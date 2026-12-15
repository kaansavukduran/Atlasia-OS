// From the project root with eSpeak NG 1.52.0 and ffmpeg installed.
// Existing MP3s are reused when their encoded audio is unchanged.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "vite";
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
});
const temp = mkdtempSync(join(tmpdir(), "atlasia-math-"));
try {
  const { byTime } = await server.ssrLoadModule("/src/math/catalog.ts");
  const { mathClip, narration } =
    await server.ssrLoadModule("/src/math/audio.ts");
  const record = {};
  mkdirSync("public/sayma", { recursive: true });
  for (const t of byTime) {
    for (let take = 0; take < 6; take++) {
      const stage = Math.min(take, 3),
        answer = take - stage;
      const name = mathClip(t, stage, answer)?.split("/").at(-1);
      if (!name) continue;
      const text = narration(t, stage, answer);
      record[name] = text;
      const spoken = text
        .replace(/ *\([+0-9−]+\)/g, "")
        .replaceAll("−", " eksi ")
        .replaceAll("+", " artı ")
        .replaceAll("→", " ")
        .replaceAll("×", " çarpı ")
        .replaceAll("÷", " bölü ")
        .replaceAll("=", " eşittir ")
        .replace(/[“”]/g, "");
      const wav = join(temp, "clip.wav");
      const out = join(temp, name);
      execFileSync(process.env.ESPEAK || "espeak-ng", [
        ...(process.env.ESPEAK_PATH
          ? ["--path=" + process.env.ESPEAK_PATH]
          : []),
        "-v",
        "tr+f3",
        "-p",
        "42",
        "-s",
        "143",
        "-g",
        "1",
        "-w",
        wav,
        spoken,
      ]);
      execFileSync("ffmpeg", [
        "-nostdin",
        "-y",
        "-v",
        "error",
        "-i",
        wav,
        "-b:a",
        "40k",
        "-ac",
        "1",
        "-ar",
        "22050",
        out,
      ]);
      execFileSync("ffmpeg", [
        "-nostdin",
        "-v",
        "error",
        "-xerror",
        "-i",
        out,
        "-f",
        "null",
        "-",
      ]);
      const dest = "public/sayma/" + name;
      const next = readFileSync(out);
      let current;
      try {
        current = readFileSync(dest);
      } catch {}
      if (!current?.equals(next)) writeFileSync(dest, next);
    }
  }
  console.log(
    Object.keys(record).length,
    "ses. tests/mathPath.test.ts için metin özeti",
    createHash("sha256").update(JSON.stringify(record)).digest("hex"),
  );
} finally {
  await server.close();
  rmSync(temp, { recursive: true, force: true });
}
