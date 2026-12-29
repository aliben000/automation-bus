#!/usr/bin/env python3
"""Send tasks to the open-model team through OpenRouter. Standard library only.

  python3 team/team.py list                       show the members
  python3 team/team.py check                      check models and prices
  python3 team/team.py ask writer "Write ..."     one task (or --file brief.md, or stdin)
  python3 team/team.py batch jobs.json            several tasks at once
  python3 team/team.py costs                      spending recorded on this machine

jobs.json: [{"member": "writer", "task": "..."}, {"member": "scout", "file": "notes.md"}]
"""
import argparse
import concurrent.futures
import datetime
import json
import os
import re
import sys
import threading
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
API = "https://openrouter.ai/api/v1"
LOG = HERE / "logs" / "usage.jsonl"

PRIVATE = {
    "an email address": re.compile(r"[\w.+-]+@[\w-]+\.[A-Za-z]{2,}"),
    "an API key": re.compile(r"\b(?:sk|pk|ghp|xox[abp])[-_][A-Za-z0-9_-]{16,}"),
}


class TeamError(Exception):
    """A problem to show the user without a traceback."""


def load_config():
    return json.loads((HERE / "team.json").read_text(encoding="utf-8"))


def call_api(path, body=None, timeout=60):
    # In the cloud the network proxy swaps in the saved key, so a dummy is enough.
    key = os.environ.get("OPENROUTER_API_KEY") or "set-by-proxy"
    request = urllib.request.Request(
        API + path,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        detail = error.read().decode(errors="replace")[:500]
        raise TeamError(f"OpenRouter returned HTTP {error.code}: {detail}") from error
    except (urllib.error.URLError, OSError, ValueError) as error:
        raise TeamError(f"Could not get an answer from OpenRouter: {error}") from error


def fetch_prices():
    """Model id -> (USD per input token, USD per output token, USD per request)."""
    prices = {}
    for model in call_api("/models").get("data", []):
        price = model.get("pricing", {})
        try:
            prices[model["id"]] = tuple(
                float(price.get(k) or 0) for k in ("prompt", "completion", "request")
            )
        except (TypeError, ValueError):
            continue
    return prices


def check_private(text):
    for label, pattern in PRIVATE.items():
        if pattern.search(text):
            raise TeamError(
                f"Not sent: the task seems to contain {label}. "
                "Remove it, or use --allow-private if it is safe to share."
            )


def read_log():
    if not LOG.exists():
        return []
    return [json.loads(x) for x in LOG.read_text(encoding="utf-8").splitlines() if x]


def today():
    return datetime.datetime.now(datetime.timezone.utc).date().isoformat()


class Team:
    def __init__(self, config, prices, api=call_api):
        self.config, self.prices, self.api = config, prices, api
        self.lock = threading.Lock()
        self.committed = sum(r["usd"] for r in read_log() if r["day"] == today())

    def ask(self, name, task, allow_private=False):
        members, limits = self.config["members"], self.config["limits"]
        if name not in members:
            raise TeamError(f"No member called '{name}'. Choose from: {', '.join(members)}")
        if not task.strip():
            raise TeamError("The task is empty.")
        if not allow_private:
            check_private(task)
        member = members[name]
        model = member["model"]
        price = self.prices.get(model)
        if price is None or min(price) < 0:
            raise TeamError(f"{model} has no known price on OpenRouter. Run 'check'.")

        system = f"{self.config['shared_rules']}\n\n{member['instructions']}"
        # A token is at least one byte, so the byte count is a safe upper bound.
        worst = (
            (len((system + task).encode()) + 100) * price[0]
            + member["max_tokens"] * price[1]
            + price[2]
        )
        if worst > limits["max_usd_per_task"]:
            raise TeamError(
                f"Not sent: could cost up to ${worst:.4f}, "
                f"over the ${limits['max_usd_per_task']:.2f} task limit."
            )
        with self.lock:
            if self.committed + worst > limits["max_usd_per_day"]:
                raise TeamError(
                    f"Not sent: could pass the ${limits['max_usd_per_day']:.2f} daily limit "
                    f"(${self.committed:.4f} used or reserved)."
                )
            self.committed += worst

        # If the call fails we keep the reservation: it may still have been billed.
        reply = self.api(
            "/chat/completions",
            {
                "model": model,
                "messages": [
                    {"role": "system", "content": system},
                    {"role": "user", "content": task},
                ],
                "temperature": member["temperature"],
                "max_tokens": member["max_tokens"],
                "usage": {"include": True},
            },
            limits["timeout_seconds"],
        )
        usage = reply.get("usage") or {}
        cost = usage.get("cost")
        usd = float(cost) if cost is not None else worst
        self._record(name, model, usage, usd, worst)

        if reply.get("error"):
            raise TeamError(f"{name}: {reply['error']}")
        choice = (reply.get("choices") or [{}])[0]
        text = (choice.get("message") or {}).get("content") or ""
        cut_off = choice.get("finish_reason") == "length"
        if not text.strip():
            why = "it used all its tokens before answering" if cut_off else "empty reply"
            raise TeamError(f"{name} gave no answer ({why}). Cost ${usd:.4f}.")
        return {"member": name, "model": model, "text": text, "usd": usd, "cut_off": cut_off}

    def _record(self, name, model, usage, usd, reserved):
        row = {
            "day": today(), "member": name, "model": model, "usd": usd,
            "tokens_in": usage.get("prompt_tokens"),
            "tokens_out": usage.get("completion_tokens"),
        }
        with self.lock:
            self.committed += usd - reserved
            LOG.parent.mkdir(parents=True, exist_ok=True)
            with LOG.open("a", encoding="utf-8") as f:
                f.write(json.dumps(row) + "\n")


def show(result):
    print(result["text"])
    if result["cut_off"]:
        print("WARNING: this answer was cut off at the token limit.", file=sys.stderr)
    print(f"[{result['member']} | {result['model']} | ${result['usd']:.5f}]", file=sys.stderr)


def run_batch(team, jobs, allow_private=False):
    def one(job):
        try:
            task = job.get("task") or ""
            if job.get("file"):
                task += "\n\n" + Path(job["file"]).read_text(encoding="utf-8")
            return team.ask(job.get("member", ""), task, allow_private)
        except (TeamError, OSError) as error:
            return {"member": job.get("member", "?"), "error": str(error)}

    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        return list(pool.map(one, jobs))


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    sub = parser.add_subparsers(dest="command", required=True)
    for name in ("list", "check", "costs"):
        sub.add_parser(name)
    ask = sub.add_parser("ask")
    ask.add_argument("member")
    ask.add_argument("task", nargs="?")
    ask.add_argument("--file", help="text added after the task")
    batch = sub.add_parser("batch")
    batch.add_argument("jobs")
    for p in (ask, batch):
        p.add_argument("--allow-private", action="store_true")
    args = parser.parse_args()
    config = load_config()

    if args.command == "list":
        for name, m in config["members"].items():
            print(f"{name:8} {m['model']:32} {m['job']}")
        return 0
    if args.command == "costs":
        rows = read_log()
        print(f"Today: ${sum(r['usd'] for r in rows if r['day'] == today()):.4f}")
        print(f"All recorded here: ${sum(r['usd'] for r in rows):.4f} over {len(rows)} tasks")
        return 0

    if args.command == "ask":
        task = args.task or ""
        if args.file:
            task += "\n\n" + Path(args.file).read_text(encoding="utf-8")
        elif not task:
            task = sys.stdin.read()
    prices = fetch_prices()

    if args.command == "check":
        missing = 0
        for name, m in config["members"].items():
            p = prices.get(m["model"])
            missing += p is None
            info = f"${p[0]*1e6:.3f} in / ${p[1]*1e6:.3f} out per 1M tokens" if p else "NOT FOUND"
            print(f"{name:8} {m['model']:32} {info}")
        return 1 if missing else 0

    team = Team(config, prices)
    if args.command == "ask":
        show(team.ask(args.member, task, args.allow_private))
        return 0
    jobs = json.loads(Path(args.jobs).read_text(encoding="utf-8"))
    results = run_batch(team, jobs, args.allow_private)
    print(json.dumps(results, indent=2, ensure_ascii=False))
    return 1 if any("error" in r for r in results) else 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (TeamError, OSError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        sys.exit(1)
