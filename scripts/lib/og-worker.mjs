/** Worker for scripts/generate-og-images.mjs: renders the cards it is sent and writes each JPEG to its paths. */
import fs from "fs";
import path from "path";
import { parentPort } from "worker_threads";
import { renderOgImage } from "./og-image.mjs";

parentPort.on("message", async (job) => {
  try {
    const jpg = await renderOgImage(job.card);
    for (const file of [job.cacheFile, job.outFile]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, jpg);
    }
    parentPort.postMessage({ id: job.id, ok: true });
  } catch (error) {
    parentPort.postMessage({ id: job.id, ok: false, error: String(error?.stack ?? error) });
  }
});
