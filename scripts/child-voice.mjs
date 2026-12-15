// Run at the repository root with eSpeak NG and ffmpeg installed.
// One dictionary per story keeps offline installation to one request per lesson.
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "vite";
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const { storyIds, phrases } = await server.ssrLoadModule(
    "/src/child/stories.ts",
  );
  mkdirSync("public/ilk-adim", { recursive: true });
  for (const id of storyIds) {
    const out = "public/ilk-adim/" + id + ".json";
    let old = {};
    try {
      old = JSON.parse(readFileSync(out, "utf8"));
    } catch {}
    const audio = {};
    for (const text of phrases(id)) {
      if (old[text]) {
        audio[text] = old[text];
        continue;
      }
      const input = execFileSync(
        process.env.ESPEAK || "espeak-ng",
        [
          ...(process.env.ESPEAK_PATH
            ? ["--path=" + process.env.ESPEAK_PATH]
            : []),
          "-v",
          "tr+f3",
          "-p",
          "43",
          "-s",
          "131",
          "-g",
          "1",
          "--stdout",
          text,
        ],
        { maxBuffer: 2 ** 22 },
      );
      const clip = execFileSync(
        "ffmpeg",
        [
          "-loglevel",
          "error",
          "-i",
          "pipe:0",
          "-af",
          "highpass=f=80,loudnorm=I=-20:TP=-2:LRA=8",
          "-ac",
          "1",
          "-ar",
          "22050",
          "-c:a",
          "libmp3lame",
          "-b:a",
          "40k",
          "-f",
          "mp3",
          "pipe:1",
        ],
        { input },
      );
      audio[text] = clip.toString("base64");
    }
    writeFileSync(out, JSON.stringify(audio, null, 1) + "\n");
    console.log(id, Object.keys(audio).length);
  }
} finally {
  await server.close();
}
