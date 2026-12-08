import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula — entry for
// u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.
// One formula text (997 chars) a studio can hand to a model: a prompt
// template, a character lock, a sound lock, a concrete workflow with
// tool chain + settings, and the scene-by-scene application to
// "Milo the Orange Cat and the Rain Lantern".
const ENTRY = `MILO FORMULA — template, workflow, scenes. CHARACTER LOCK — paste verbatim every scene: 'Milo, small orange tabby, white chest/paws, green eyes, red scarf, same proportions and face, Pixar-style, soft fur.' SOUND LOCK: rain -18 dB; lantern hum 220 Hz -30 dB; piano 70 BPM A-minor; one soft meow; no dialogue. WORKFLOW: 1) Midjourney v6 --ar 16:9 --seed 42, keyframes = Milo block + scene line; 2) Runway Gen-4 img2video, 24fps, 5s, camera lock, motion 5; 3) ElevenLabs v3, -14 LUFS; 4) CapCut: rain 40%, bloom 25%, teal-orange, 1080p. NEGATIVE: no extra limbs/text/watermark/colour shift. SCENES: 1 Rainy street — Milo under dripping awning, neon in puddles, wide. 2 Puddle — Milo bats a ripple, lantern light doubles, close-up. 3 Alley — Milo follows the glow, slow push-in. 4 Lantern stall — vendor hands Milo a paper lantern, warm on his face, two-shot. 5 Glow — Milo lifts lantern, rain stops, street glows gold, crane-up. CHECK: same cat/hum/grade in all 5; drift = regenerate that shot only.`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
