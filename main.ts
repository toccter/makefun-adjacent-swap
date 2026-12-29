import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((file) => file.endsWith(".in"));
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") lines.pop();
const swapped = lines.map((line) => {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const temporary = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = temporary;
  }
  return characters.join("");
});
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), swapped.join("\n") + "\n");
