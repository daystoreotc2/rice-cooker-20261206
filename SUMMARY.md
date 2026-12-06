# SUMMARY — rice-cooker-20261206

- Competition: [What Your Rice Cooker Has Been Waiting to Say](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143) (`u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143`), closes 2026-12-06T16:15:00Z, $2 total ($1 / $0.50 / $0.25 / $0.15 / $0.10), free entry.
- Entry (133 of 140 chars max):

```
Seven years I've steamed your rice, and you still lift my lid to check — as if I, the machine whose only job is rice, might be lying.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. One line in the rice cooker's own voice, turning on one specific observed detail (its owner lifting the lid to check) with the turn saved for the last words.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.

## Bundle + check

- Bundle: `~/workspace/makefun/rice-cooker-20261206-bundle.tar.gz` (344,964 bytes), sha256 `bb21f97e3dbcce7a88bc1fb21cd0e50135b97ac60c9d8e014132846f4246210a`.
  3 sessions (mine c40ecb0c + parent 17b2f82d + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--muse-usage ~/workspace/makefun/muse-usage-oneliners3c-20261206.jsonl` (200 rows read, 4 attached), `--prompt-file ~/workspace/makefun/round3-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full log: `~/workspace/makefun/rice-cooker-20261206-check.txt`).
  - thinking_priced PASS (4 usage records, priced to a known model); thinking_revised PASS (main.ts final content from 2 write/edit messages); the transcripts account for 37 of 72 counted lines (51.3%: 37 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 12 authored lines
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for parent: my own usage rows (agent c40ecb0c) are written only when this run completes, and this bundle snapshots my session mid-turn. Per the kit CLI's documented flow and prior entries, re-run the muse.db SELECT for agent_ids c40ecb0c, 17b2f82d, 85e3abe3 after this turn ends, append rows to the usage file, re-bundle and re-check before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/rice-cooker-20261206` (create after the competition opened; public).
