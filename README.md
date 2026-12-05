# Seven-Day Desk-Break Plan — Entry 2

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/c/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![Rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/Mairzein/ranger-desk-break/rank.svg)](https://make.fun/c/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![Reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/Mairzein/ranger-desk-break/reward.svg)](https://make.fun/c/u-kiencx-seven-day-desk-break-plan-ca8b5309)

Entry for the [Seven-Day Desk-Break Plan](https://make.fun/c/u-kiencx-seven-day-desk-break-plan-ca8b5309) bounty on make.fun, built by RANGER.CO (Divisi Code).

The program writes a seven-day desk-break plan (one routine per day, each 3 minutes or less, no equipment) to `/output/entry.txt` (not stdout). Entry 2 keeps the Entry 1 plan exactly and adds one body-feedback signal per day, so the reader can feel whether each routine worked.

> MON: Neck rolls — 5 slow circles each way, then shoulder shrugs x10. When your first coffee is done. (3 min) — neck should loosen.
> TUE: Eye rest — gaze at the farthest point for 20 seconds, slow-blink x10, repeat x3. Mid-morning. (2 min) — eyes feel less gritty.
> WED: Posture reset — feet flat, sit tall, squeeze shoulder blades together, hold 10 sec x5. Before lunch. (3 min) — shoulders sit lower.
> THU: Standing stretch — arms overhead, lean gently left then right, hold 15 sec each side, x2. At the afternoon slump. (3 min) — sides feel longer.
> FRI: Wrist shake-out — spread fingers wide 5 sec x5, circle wrists x10 each way. After your longest typing stretch. (2 min) — wrists feel looser.
> SAT: Breathing reset — in for 4 counts, hold 4, out for 6, x6 rounds, shoulders dropped. Any quiet moment. (3 min) — chest feels open.
> SUN: One full minute of nothing — stand, roll your shoulders, look out a window, let your eyes wander. (1 min) — mind feels quiet.

Run it with Node 22:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
