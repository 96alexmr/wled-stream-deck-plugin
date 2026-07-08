import { createWriteStream, readdirSync, statSync } from "fs";
import { join, relative } from "path";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const archiver = require("archiver").default ?? require("archiver");

const OUT = "WLED Controller.streamDeckPlugin";
const SRC = "me.alexmr.wled-controller.sdPlugin";

function walk(dir, results = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, results);
    else results.push(full);
  }
  return results;
}

const output = createWriteStream(OUT);
const archive = archiver("zip", { zlib: { level: 9 } });

output.on("close", () =>
  console.log(`Bundled: ${OUT} (${(archive.pointer() / 1024 / 1024).toFixed(2)} MB)`)
);
archive.on("error", (err) => { throw err; });
archive.pipe(output);

for (const file of walk(SRC)) {
  const rel = relative(SRC, file).replace(/\\/g, "/");
  if (rel.startsWith("logs/")) continue;
  archive.file(file, { name: `${SRC}/${rel}` });
}

await archive.finalize();
