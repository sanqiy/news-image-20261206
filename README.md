# news-image-20261206

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/sanqiy/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/sanqiy/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

This repository contains one picture that works like the front page of a newspaper for Sunday, 6 December 2026. Its headline story is the Bitcoin crash: the price fell to about forty-one thousand seven hundred dollars on Friday night, its lowest since early 2024 and roughly sixty-five percent below the one-hundred-twenty-six-thousand-dollar peak of October 2025, with three point eight billion dollars of leveraged bets wiped out in a single day. Below the chart, the page carries the firing-squad execution of the Fort Hood gunman, twenty-six deaths in a tunnel fire in Fujian, eight hostages killed at a mine in Balochistan, an F-16 lost near the Strait of Hormuz, a Ukrainian strike on a chemical plant in the Tver region, and a new storm heading for Gaza. Five short briefs finish the page: a TSMC plant in Arizona, Chelsea beating Liverpool, Russian casualty figures, an Australian heatwave, and a delayed Nvidia filing. All of the reporting — headline, chart, boxed stories and briefs — lives inside the picture itself, so opening the PNG alone shows the full day's front page.

## Run it

```sh
mkdir -p dist
MAKEFUN_OUTPUT_DIR="$PWD/dist" node main.ts
```

Running the script validates `entry.png` beside `main.ts` and places an identical copy in the chosen output folder.

*Submitted to the make.fun bounty with referral sanqi — bounty page: https://make.fun/bounty/news-image-20261206*
