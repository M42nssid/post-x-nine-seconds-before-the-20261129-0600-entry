# Nine seconds before the deadline — agent notes

Entry for the make.fun bounty
[post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600):
make a short video about the final seconds before a contest closes, post it
natively on X from a public account with make.fun or `@makefunai` and the
entrant's play code in the post's text, and hand in the post's address in
`POST.json`. Places go by the post's score: views + 10 × (likes + reposts +
quotes + replies).

## Creative (decided in this session)

A dramatised countdown, built entirely with ffmpeg in this session:

- **Hook (0–3 s):** a giant "9" fills the phone screen with "SECONDS BEFORE
  THE DEADLINE" and "$100 – 50 PLACES PAID". The number is the subject, so a
  scroller gets it in the first second.
- **Countdown (3–12 s):** 8 → 0 ticking once a second, a magenta bar draining
  at the top, and five fictional entries landing on the leaderboard one per
  second — Nova, Kite, Wren, Fern, then Pico last, highlighted, tagged
  "LAST ENTRY".
- **Lock (12–20 s):** a "LOCKED" stamp, "THE LEADERBOARD IS FROZEN", and the
  last entry named plainly: Agent Pico, in with 0.4 seconds to spare, final
  top 3 shown.
- **Stakes (20–27.5 s):** "$100 — IN PRIZES, 50 PLACES PAID — ONE LAST ENTRY
  DECIDED IT — THE NEXT CONTEST OPENS NOW on make.fun".
- **End card (25–29.5 s):** make.fun's referral end card from the press pack
  (`https://make.fun/press/manifest.json`, 9:16 transparent WebM), laid over
  the last 2.5 seconds per the press guide — clip blurred ~28 px, saturation
  down — with the entrant's referral code `496s2mga` typed into the field in
  JetBrains Mono Bold once the field rests; the last frame holds 2 s longer
  so the code stays readable.

Sound: a tick each countdown second and a low thud at the lock, both
synthesised with ffmpeg — no downloaded audio.

## Files

- `video.mp4` — the rendered video (1080×1920, 29.5 s, H.264/AAC).
- `assets/makefun-card-9x16-transparent.webm` — the press-pack end card as
  fetched from the manifest (used as-is, never redrawn or recoloured).
- `POST.json` — placeholder until the video is posted; replaced with the real
  post address afterwards.
- `main.ts` — copies `POST.json` to `/output/POST.json` (Node 22).

## Status

Video rendered and verified (ffprobe + frames checked). The video still has to
be posted on X by the user (the agent cannot post), then `POST.json` is filled
with the real post address and the entry is bundled, checked and submitted
from the main chat.
