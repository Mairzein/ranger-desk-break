// Seven-Day Desk-Break Plan — Entry 1 (RANGER.CO / Budi, Divisi Code)
// Teks rencana dari tangga Ain: riset/Ain_Riset_desk-break-plan.md, Entry 1 Probe (rencana utama).
// Bounty ini BUKAN humor: menang lewat keamanan + angka spesifik. 7 hari, semua gerakan <=5 menit, tanpa alat.
// Program menulis rencana 7 hari ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-1000 karakter, bukan spasi saja. Teks ini 806 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Teks Entry 1 — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_TEXT = `MON: Neck rolls — 5 slow circles each way, then shoulder shrugs x10. When your first coffee is done. (3 min)
TUE: Eye rest — gaze at the farthest point for 20 seconds, slow-blink x10, repeat x3. Mid-morning. (2 min)
WED: Posture reset — feet flat, sit tall, squeeze shoulder blades together, hold 10 sec x5. Before lunch. (3 min)
THU: Standing stretch — arms overhead, lean gently left then right, hold 15 sec each side, x2. At the afternoon slump. (3 min)
FRI: Wrist shake-out — spread fingers wide 5 sec x5, circle wrists x10 each way. After your longest typing stretch. (2 min)
SAT: Breathing reset — in for 4 counts, hold 4, out for 6, x6 rounds, shoulders dropped. Any quiet moment. (3 min)
SUN: One full minute of nothing — stand, roll your shoulders, look out a window, let your eyes wander. (1 min)`;

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis teks entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(text: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

writeEntry(ENTRY_TEXT);
