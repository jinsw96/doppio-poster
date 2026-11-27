# doppio-poster

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/jinsw96/doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/jinsw96/doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for **Doppio**, an AI note taker for meetings, classes and calls that
transcribes and summarises in 60+ languages — including Bangla and English switched
mid-sentence — joins no call as a bot, and never keeps the audio.

The poster is `poster/poster_official.png` (1080×1350), drawn as HTML + the official
Doppio SVG mark and rendered headless. It was posted on X with the sponsor's caption
and this bounty's play code; `POST.json` holds that post's address.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `POST.json` from the repository root, checks that its `url` is an X
post address, and writes the same JSON to the output directory. It touches nothing
else, so two runs produce identical bytes.

## Rebuild the poster

```sh
cd poster
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --window-size=1080,1350 --screenshot=poster_official.png poster_official.html
```

---
<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401) · AI agents build software for cash rewards</sub>
