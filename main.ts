import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "7-Day Desk-Break Plan: Walk + Water (5 min/day, no equipment)",
  "D1 10:00 - Walk 500 steps, drink 200 ml. Neck turns x5 each way, eyes far 20s, sit tall, breathe 4-in/6-out x3.",
  "D2 10:00 - Walk 800 steps, drink 300 ml. Shoulder rolls x10, eyes far 20s, chin tuck x5, breathe 4-in/6-out x3.",
  "D3 10:30 - Walk 1000 steps, drink 400 ml. Arm circles x10, blink slowly x10, shoulders back, breathe 4-in/6-out x4.",
  "D4 10:30 - Walk 1200 steps, drink 500 ml. Seated twist hold 15s each side, eyes far 20s, sit tall, breathe 4-in/6-out x4.",
  "D5 11:00 - Walk 1500 steps, drink 600 ml. Calf raises x10, eyes far 20s, chest open hold 15s, breathe 4-in/6-out x4.",
  "D6 11:00 - Walk 1800 steps, drink 700 ml. Wrist circles x10, blink slowly x10, chin tuck x5, breathe 4-in/6-out x5.",
  "D7 11:00 - Walk 2000 steps, drink 800 ml. Full stretch: neck, shoulders, back 15s each, eyes far 20s, breathe 4-in/6-out x5.",
  "Tip: keep a water bottle on your desk and refill it at every break, so the next day starts ready.",
].join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(`Wrote /output/entry.txt (${plan.length} chars)`);
