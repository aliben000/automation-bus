import copy
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "team"))
import team as t


def reply(text="done", cost=0.001, finish="stop"):
    return {"choices": [{"message": {"content": text}, "finish_reason": finish}],
            "usage": {"cost": cost, "prompt_tokens": 5, "completion_tokens": 5}}


class TeamTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        patch = mock.patch.object(t, "LOG", Path(tmp.name) / "logs" / "usage.jsonl")
        patch.start()
        self.addCleanup(patch.stop)
        self.config = copy.deepcopy(t.load_config())
        self.prices = {m["model"]: (1e-7, 1e-6, 0) for m in self.config["members"].values()}
        self.api = mock.Mock(return_value=reply())

    def team(self):
        return t.Team(self.config, self.prices, self.api)

    def refused(self, message, *args):
        with self.assertRaisesRegex(t.TeamError, message):
            self.team().ask(*args)
        self.api.assert_not_called()

    def test_sends_member_model_and_logs_cost(self):
        self.assertEqual(self.team().ask("writer", "Five titles")["text"], "done")
        body = self.api.call_args.args[1]
        self.assertEqual(body["model"], self.config["members"]["writer"]["model"])
        self.assertEqual(t.read_log()[0]["usd"], 0.001)
        self.assertAlmostEqual(self.team().committed, 0.001)

    def test_refuses_before_sending(self):
        self.refused("No member", "nobody", "x")
        self.refused("empty", "writer", "  ")
        self.refused("email", "writer", "Write to jane@example.com")
        self.refused("API key", "writer", "use sk-or-v1-abcdefabcdefabcdef")

    def test_task_limit(self):
        self.config["limits"]["max_usd_per_task"] = 0.000001
        self.refused("task limit", "writer", "x")

    def test_unknown_price_is_refused(self):
        self.prices.clear()
        self.refused("no known price", "writer", "x")

    def test_daily_limit_holds_in_parallel(self):
        # Each writer task reserves a little over $0.006, so only two fit.
        self.config["limits"]["max_usd_per_day"] = 0.015
        self.api.return_value = reply(cost=0.0062)
        results = t.run_batch(self.team(), [{"member": "writer", "task": "x"}] * 5)
        self.assertEqual(sum("text" in r for r in results), 2)

    def test_empty_and_cut_off_answers(self):
        self.api.return_value = reply(text="", finish="length")
        with self.assertRaisesRegex(t.TeamError, "used all its tokens"):
            self.team().ask("critic", "x")
        self.api.return_value = reply(finish="length")
        self.assertTrue(self.team().ask("critic", "x")["cut_off"])

    def test_one_bad_job_does_not_stop_the_batch(self):
        jobs = [{"member": "nobody", "task": "x"}, {"member": "clerk", "task": "x"}]
        results = t.run_batch(self.team(), jobs)
        self.assertIn("error", results[0])
        self.assertEqual(results[1]["text"], "done")


if __name__ == "__main__":
    unittest.main()
