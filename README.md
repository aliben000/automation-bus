# automation-bus

An AI team led by Claude, with open models as specialists.

| Member | Job |
|---|---|
| Claude (lead) | Plans, assigns, checks, reports |
| Scout | Summarises market and competitor data |
| Builder | Drafts formulas, scripts and automations |
| Writer | Writes listings, emails and posts |
| Critic | Finds mistakes in the others' work |
| Clerk | Sorts and reformats data |

## Use it
Open this repository in Claude Code and say what you want, for example:
"Use the team to write the listing for my cleaning business kit."

## Set up
- **Claude Code on the web:** save an OpenRouter key as a network secret for `openrouter.ai`.
- **Your own computer:** set the `OPENROUTER_API_KEY` environment variable.

Never save the key in this repository. Set a credit limit on the key in OpenRouter too:
the daily limit in `team/team.json` only counts tasks run on the same machine.
