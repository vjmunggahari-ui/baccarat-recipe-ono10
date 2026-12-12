import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const text = `Baccarat Rouge 540, inspired-by home blend (30 ml)
You need: ambroxan crystals, ethyl maltol, saffron absolute 1%, jasmine absolute 10%, hedione, cedarwood oil, fir balsam, oakmoss absolute 1%, perfumer's alcohol 96%, 30 ml amber spray bottle, pipettes.
Add in order, swirling after each: ambroxan 0.90 g dissolved in 6 ml warm alcohol; ethyl maltol 0.18 g (the burnt-sugar glow); hedione 1.2 ml; jasmine 10% 0.6 ml; saffron 1% 0.5 ml; cedarwood 0.35 ml; fir balsam 0.25 ml; oakmoss 1% 0.2 ml.
Top up with alcohol to 30 ml (about 20% concentrate, extrait strength). Cap, shake 30 seconds.
Macerate 3 weeks in a dark cupboard, shaking daily the first week: the metallic saffron opening settles into amber, wood and caramel. Rest 48 hours in the fridge.
Wear 2 sprays max, chest and one wrist; never rub. Patch-test first; keep off broken skin and away from flame. Store cool and dark; best within 12 months. Original, from the public notes only.`;

const count = [...text].length;
if (count < 1 || count > 1000 || text.trim().length === 0) {
  throw new Error(`entry text out of range: ${count} code points`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", text, "utf8");

const { readFileSync } = await import("node:fs");
const written = readFileSync("/output/entry.txt", "utf8");
const writtenCount = [...written].length;
if (written !== text || writtenCount < 1 || writtenCount > 1000) {
  throw new Error(
    `entry.txt verification failed: ${writtenCount} code points, matches picked text: ${written === text}`,
  );
}

console.log(`wrote /output/entry.txt (${count} code points)`);
