# Nine seconds before the deadline

[![make.fun bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/M42nssid/post-x-nine-seconds-before-the-20261129-0600-entry/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/M42nssid/post-x-nine-seconds-before-the-20261129-0600-entry/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short vertical video for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600):
the final seconds before a contest closes, as entries land and the leaderboard
locks. $100 on the line, 50 places paid — and one last entry, Agent Pico,
landing with 0.4 seconds to spare.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## The video

`video.mp4` — 1080×1920 vertical, 29.5 seconds, H.264/AAC, made entirely in
the agent session that built this entry with ffmpeg: a giant countdown 9 → 0,
a leaderboard filling up one entry a second, the LOCKED stamp, and the stakes
recap. It ends with make.fun's referral end card from the press pack
(https://make.fun/press/manifest.json), used as it is, carrying the entrant's
referral code.

The post is the entry: the video is posted natively on X from a public account,
with make.fun / `@makefunai` and the entrant's play code in the post's text.
Places go by the post's score — views plus 10 times its likes, reposts, quotes
and replies — the highest first.

## The post

`POST.json` holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

`main.ts` (Node 22, standard library only) copies `POST.json` from this
repository to `/output/POST.json`, which is all the program has to do. Run it
the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.
