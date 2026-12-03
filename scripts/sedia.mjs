// npm run sedia
// 1. Ambil setiap video dalam folder "rakaman" (video mentah dari telefon).
// 2. Kecilkan saiz ke public/video/<nama>.mp4 supaya muat dihantar ke GitHub.
// 3. Jana sari kata Bahasa Melayu (Whisper "small") ke public/video/<nama>-captions.json.
// Video yang sudah siap dilangkau, jadi selamat dijalankan berulang kali.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { extname, join, parse } from "node:path";

const MASUK = "rakaman";
const KELUAR = join("public", "video");
const JENIS = new Set([".mp4", ".mov", ".m4v", ".mkv", ".webm"]);
const HAD_GITHUB_MB = 95;

const jalan = (args) =>
  spawnSync("npx", args, { stdio: "inherit", shell: true }).status === 0;

const slug = (nama) =>
  nama
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "video";

mkdirSync(MASUK, { recursive: true });
mkdirSync(KELUAR, { recursive: true });

const fail = readdirSync(MASUK).filter((f) => JENIS.has(extname(f).toLowerCase()));
if (fail.length === 0) {
  console.log(`\nTiada video dalam folder "${MASUK}". Letak video di situ, kemudian jalankan semula: npm run sedia\n`);
  process.exit(0);
}

let ada_masalah = false;

for (const f of fail) {
  const nama = slug(parse(f).name);
  const asal = join(MASUK, f);
  const video = join(KELUAR, `${nama}.mp4`);
  const sarikata = join(KELUAR, `${nama}-captions.json`);
  console.log(`\n=== ${f} ===`);

  if (!existsSync(video)) {
    console.log("Mengecilkan video...");
    const ok = jalan([
      "remotion", "ffmpeg", "-y", "-loglevel", "error",
      "-i", `"${asal}"`,
      "-vf", `"scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))'"`,
      "-c:v", "libx264", "-crf", "23", "-preset", "veryfast", "-pix_fmt", "yuv420p",
      "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
      `"${video}"`,
    ]);
    if (!ok) {
      console.log("Gagal mengecilkan video ini. Langkau.");
      ada_masalah = true;
      continue;
    }
  } else {
    console.log("Video sudah dikecilkan. Langkau.");
  }

  const mb = statSync(video).size / 1024 / 1024;
  if (mb > HAD_GITHUB_MB) {
    console.log(`AMARAN: ${video} ialah ${mb.toFixed(0)} MB, terlalu besar untuk GitHub. Pendekkan video atau potong kepada beberapa bahagian.`);
    ada_masalah = true;
  }

  if (!existsSync(sarikata)) {
    console.log("Menjana sari kata (kali pertama akan muat turun model, sekali sahaja)...");
    const ok = jalan([
      "remotion", "whisper", "transcribe", `"${video}"`,
      "--model", "small", "--language", "ms",
      "--output", `"${sarikata}"`,
    ]);
    if (!ok) {
      console.log("Gagal menjana sari kata untuk video ini.");
      ada_masalah = true;
    }
  } else {
    console.log("Sari kata sudah ada. Langkau.");
  }
}

console.log(
  ada_masalah
    ? "\nSiap, tapi ada masalah di atas. Ambil screenshot dan hantar kepada Claude.\n"
    : "\nSiap! Buka GitHub Desktop, tekan Commit, kemudian Push. Lepas itu beritahu Claude.\n",
);
