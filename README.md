# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/nimonandang15/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/nimonandang15/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

Entry for the [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) competition on make.fun.

## The formula

A 997-character formula a studio can hand to a model for AI animation of
"Milo the Orange Cat and the Rain Lantern": a prompt template, a verbatim
character lock (small orange tabby, white chest/paws, green eyes, red scarf),
a sound lock (rain −18 dB, lantern hum 220 Hz, piano 70 BPM A-minor, one soft
meow), a concrete workflow (Midjourney v6 → Runway Gen-4 → ElevenLabs v3 →
CapCut, with exact settings), and five scenes from the first rainy street to
the lantern's glow — with a drift check at the end.

## How it works

`main.ts` writes the formula to `/output/entry.txt` (no trailing newline) and
refuses loudly if the text ever drifts outside the competition gate of
1–1000 characters, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```
