#!/usr/bin/env node

import {
  cpSync,
  existsSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const templateDirectory = resolve(scriptDirectory, "../assets/starter-template");
const argumentsList = process.argv.slice(2);
const targetArgument = argumentsList[0];

function optionValue(name, fallback) {
  const index = argumentsList.indexOf(name);
  return index >= 0 && argumentsList[index + 1] ? argumentsList[index + 1] : fallback;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "immersive-webgl-story";
}

if (!targetArgument || targetArgument.startsWith("--")) {
  console.error(
    "Usage: node create-project.mjs /absolute/output/path [--title \"Title\"] [--subject \"Subject\"]",
  );
  process.exit(1);
}

const targetDirectory = resolve(targetArgument);
const title = optionValue("--title", "Immersive Field");
const subject = optionValue("--subject", "motion and memory");

if (existsSync(targetDirectory) && readdirSync(targetDirectory).length > 0) {
  console.error(`Target directory is not empty: ${targetDirectory}`);
  process.exit(1);
}

cpSync(templateDirectory, targetDirectory, { recursive: true });

const packagePath = join(targetDirectory, "package.json");
const packageJson = JSON.parse(readFileSync(packagePath, "utf8"));
packageJson.name = slugify(basename(targetDirectory));
writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);

const htmlPath = join(targetDirectory, "index.html");
const html = readFileSync(htmlPath, "utf8")
  .replaceAll("Immersive Field", title)
  .replaceAll("motion and memory", subject);
writeFileSync(htmlPath, html);

console.log(`Created ${title} at ${targetDirectory}`);
console.log(`Subject: ${subject}`);
console.log("Next: npm install && npm run dev");
