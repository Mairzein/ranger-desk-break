// Seven-Day Desk-Break Plan — Entry 2 (RANGER.CO / Budi, Divisi Code)
// YANG BERUBAH: dari rencana INSTRUKSI (gerakan + detik + jam) menjadi INSTRUKSI + UMPAN BALIK TUBUH — tiap hari ditutup sinyal yang bisa dirasakan pembaca.
// Sumber strategi: strategi/Ain_Strategi_Batch_E2.md (Desk-Break E2; variasi lama "ganti 3 gerakan" DIBATALKAN).
// Bounty ini BUKAN humor: menang lewat keamanan + angka spesifik. 7 hari, semua gerakan <=5 menit, tanpa alat.
// Program menulis rencana 7 hari ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-1000 karakter, bukan spasi saja. Teks ini 959 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Teks Entry 2 — kerangka E1 dipertahankan persis + satu kalimat umpan balik tubuh per hari. */
const ENTRY_TEXT = `MON: Neck rolls — 5 slow circles each way, then shoulder shrugs x10. When your first coffee is done. (3 min) — neck should loosen.
TUE: Eye rest — gaze at the farthest point for 20 seconds, slow-blink x10, repeat x3. Mid-morning. (2 min) — eyes feel less gritty.
WED: Posture reset — feet flat, sit tall, squeeze shoulder blades together, hold 10 sec x5. Before lunch. (3 min) — shoulders sit lower.
THU: Standing stretch — arms overhead, lean gently left then right, hold 15 sec each side, x2. At the afternoon slump. (3 min) — sides feel longer.
FRI: Wrist shake-out — spread fingers wide 5 sec x5, circle wrists x10 each way. After your longest typing stretch. (2 min) — wrists feel looser.
SAT: Breathing reset — in for 4 counts, hold 4, out for 6, x6 rounds, shoulders dropped. Any quiet moment. (3 min) — chest feels open.
SUN: One full minute of nothing — stand, roll your shoulders, look out a window, let your eyes wander. (1 min) — mind feels quiet.`;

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
