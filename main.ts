// Guard: gram amounts must sum exactly to the 30.00 g batch.
// Kitchen Perfumery: an original inspired-by J'adore recipe for one small
// 30.00 g bottle at 15% concentrate strength. The formula below is built
// from the fragrance's public notes only; it is not the proprietary blend.
//
// The program assembles the entry text from the weighed formula, checks it
// against the competition gate (1-900 characters, every public note named,
// gram amounts summing exactly to the batch), and writes it to entry.txt.
// Standard library only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Note = { name: string; grams: number };

const BATCH_GRAMS = 30.0;
const CONCENTRATE_GRAMS = 4.5; // 15% of the batch
const CARRIER_GRAMS = 25.5; // perfumer's alcohol, the remaining 85%

// Public notes, grouped the way the brief names them. Jasmine and rose lead
// the heart, pear and bergamot keep the opening bright, and a clean musk
// base carries the florals without turning the blend heavy.
const TOP: Note[] = [
  { name: "pear", grams: 0.25 },
  { name: "melon", grams: 0.15 },
  { name: "magnolia", grams: 0.2 },
  { name: "peach", grams: 0.2 },
  { name: "mandarin", grams: 0.2 },
  { name: "bergamot", grams: 0.2 },
];

const HEART: Note[] = [
  { name: "jasmine", grams: 0.45 },
  { name: "lily-of-the-valley", grams: 0.3 },
  { name: "tuberose", grams: 0.3 },
  { name: "freesia", grams: 0.2 },
  { name: "rose", grams: 0.35 },
  { name: "orchid", grams: 0.2 },
  { name: "plum", grams: 0.15 },
  { name: "violet", grams: 0.15 },
];

const BASE: Note[] = [
  { name: "musk", grams: 0.5 },
  { name: "vanilla", grams: 0.3 },
  { name: "cedar", grams: 0.25 },
  { name: "blackberry", grams: 0.15 },
];

function sumGrams(notes: Note[]): number {
  return notes.reduce((total, note) => total + note.grams, 0);
}

function formatLayer(label: string, notes: Note[]): string {
  const parts = notes.map((note) => `${note.name} ${note.grams.toFixed(2)}g`);
  return `${label}: ${parts.join(", ")}.`;
}

function buildEntry(): string {
  const lines = [
    "Golden Hour — inspired-by J'adore, one 30.00g bottle at 15% concentrate.",
    `Carrier: perfumer's alcohol ${CARRIER_GRAMS.toFixed(2)}g. Use fragrance oils for the notes (cedarwood/vanilla oils work too).`,
    formatLayer("Top", TOP),
    formatLayer("Heart", HEART),
    formatLayer("Base", BASE),
    "Mix: stir the base oils into the alcohol in a clean glass, then add the heart oils and stir for 30 seconds. Add the top oils last, funnel everything into a dark spray bottle, and shake gently.",
    "Rest it 14 days in a cool, dark cupboard, shaking daily the first week; it settles into a bright floral over clean musk.",
    "Patch test: dab one drop inside your elbow, wait 24 hours, and skip wearing it if the skin reddens or itches.",
  ];
  return lines.join("\n") + "\n";
}

function fail(message: string): never {
  throw new Error(`kitchen-perfumery-jadore: ${message}`);
}

function validate(entry: string): void {
  const length = [...entry].length;
  if (length < 1 || length > 900) {
    fail(`entry is ${length} characters, outside the 1-900 gate`);
  }
  if (entry.trim().length === 0) {
    fail("entry is only white space");
  }

  const allNotes = [...TOP, ...HEART, ...BASE];
  if (allNotes.length !== 18) {
    fail(`expected 18 public notes, formula has ${allNotes.length}`);
  }
  const lowered = entry.toLowerCase();
  for (const note of allNotes) {
    if (!lowered.includes(note.name)) {
      fail(`public note missing from entry: ${note.name}`);
    }
    if (!(note.grams > 0)) {
      fail(`note ${note.name} has no positive gram amount`);
    }
  }

  const concentrate = sumGrams(allNotes);
  if (Math.abs(concentrate - CONCENTRATE_GRAMS) > 1e-9) {
    fail(`concentrate sums to ${concentrate.toFixed(2)}g, not 4.50g`);
  }
  const batch = concentrate + CARRIER_GRAMS;
  if (Math.abs(batch - BATCH_GRAMS) > 1e-9) {
    fail(`batch sums to ${batch.toFixed(2)}g, not 30.00g`);
  }
  if (Math.abs(concentrate / batch - 0.15) > 1e-9) {
    fail("concentrate is not 15% of the batch");
  }

  for (const required of ["mix:", "rest it 14 days", "patch test"]) {
    if (!lowered.includes(required)) {
      fail(`entry is missing required section: ${required}`);
    }
  }
}

const entry = buildEntry();
validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(
  `wrote entry.txt (${[...entry].length} characters) to ${outputDir}`,
);
