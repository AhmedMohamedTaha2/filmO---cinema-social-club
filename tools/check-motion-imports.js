import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function walk(dir, cb) {
  fs.readdirSync(dir).forEach((file) => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, cb);
    else cb(full);
  });
}

const src = path.join(__dirname, "..", "src");
const filesWithMotion = [];

walk(src, (file) => {
  if (
    !file.endsWith(".jsx") &&
    !file.endsWith(".js") &&
    !file.endsWith(".tsx") &&
    !file.endsWith(".ts")
  )
    return;
  const txt = fs.readFileSync(file, "utf8");
  if (/\<motion/is.test(txt) || /\bmotion\b/.test(txt)) {
    const hasImport = /from\s+['"]framer-motion['"]/m.test(txt);
    if (!hasImport) {
      filesWithMotion.push(file);
    }
  }
});

if (filesWithMotion.length === 0) {
  console.log(
    "No files found that use <motion> without importing from framer-motion.",
  );
  process.exit(0);
}

console.log("Files using motion but missing import from framer-motion:");
filesWithMotion.forEach((f) => console.log(" -", f));
process.exit(1);
