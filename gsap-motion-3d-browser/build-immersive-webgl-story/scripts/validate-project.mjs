#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

const projectArgument = process.argv[2];

if (!projectArgument) {
  console.error("Usage: node validate-project.mjs /absolute/project/path");
  process.exit(1);
}

const projectDirectory = resolve(projectArgument);
const requiredFiles = ["package.json", "index.html", "src/main.js", "src/style.css"];
const failures = [];
const warnings = [];

for (const relativePath of requiredFiles) {
  if (!existsSync(join(projectDirectory, relativePath))) {
    failures.push(`Missing ${relativePath}`);
  }
}

if (failures.length === 0) {
  const packageJson = JSON.parse(
    readFileSync(join(projectDirectory, "package.json"), "utf8"),
  );
  const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };

  for (const dependency of ["three", "gsap"]) {
    if (!dependencies[dependency]) failures.push(`Missing dependency: ${dependency}`);
  }

  if (!packageJson.scripts?.build) failures.push("Missing production build script");

  const html = readFileSync(join(projectDirectory, "index.html"), "utf8");
  const main = readFileSync(join(projectDirectory, "src/main.js"), "utf8");
  const css = readFileSync(join(projectDirectory, "src/style.css"), "utf8");

  const checks = [
    [/<canvas\b/i.test(html), "Missing a dedicated visual-stage canvas"],
    [main.includes("ScrollTrigger"), "Missing ScrollTrigger choreography"],
    [main.includes("setPixelRatio"), "Missing a device-pixel-ratio cap"],
    [main.includes("visibilitychange"), "Missing hidden-document render pause"],
    [main.includes("webglcontextlost"), "Missing WebGL context-loss handling"],
    [css.includes("prefers-reduced-motion"), "Missing reduced-motion CSS"],
    [css.includes("position: fixed"), "Canvas or interface lacks fixed-stage styling"],
  ];

  for (const [passed, message] of checks) {
    if (!passed) failures.push(message);
  }

  const combinedSource = `${html}\n${main}\n${css}`;
  const placeholderSignals = [
    "STARTER_PLACEHOLDER",
    "Replace with the authored opening",
    "Replace with a subject-specific scene state",
    "Replace with an authored final state",
  ];

  if (placeholderSignals.some((signal) => combinedSource.includes(signal))) {
    failures.push("Starter placeholder content remains; replace the scaffold with authored work");
  }

  if (
    main.includes("IcosahedronGeometry") &&
    main.includes("TorusKnotGeometry") &&
    main.includes("PointsMaterial")
  ) {
    warnings.push(
      "Possible generic demo fingerprint: icosahedron + torus knot + point cloud; confirm all three are conceptually necessary",
    );
  }

  function collectFiles(directory) {
    return readdirSync(directory).flatMap((name) => {
      if (["node_modules", "dist", ".git"].includes(name)) return [];
      const path = join(directory, name);
      return statSync(path).isDirectory() ? collectFiles(path) : [path];
    });
  }

  const sourceFiles = collectFiles(projectDirectory).filter((path) =>
    [".html", ".css", ".js", ".mjs"].includes(extname(path)),
  );

  for (const path of sourceFiles) {
    const contents = readFileSync(path, "utf8");
    const remoteUrls = contents.match(/https?:\/\/[^\s"'`)]+/g) || [];
    const runtimeUrls = remoteUrls.filter(
      (url) =>
        !url.startsWith("http://www.w3.org/") &&
        !url.startsWith("https://www.w3.org/") &&
        !url.startsWith("http://127.0.0.1") &&
        !url.startsWith("http://localhost"),
    );

    if (runtimeUrls.length > 0) {
      const relativePath = path.replace(`${projectDirectory}/`, "");
      [...new Set(runtimeUrls)].forEach((url) => {
        warnings.push(`Remote runtime URL in ${relativePath}: ${url}`);
      });
    }
  }
}

if (warnings.length > 0) {
  console.warn("Warnings:");
  warnings.forEach((warning) => console.warn(`- ${warning}`));
}

if (failures.length > 0) {
  console.error("Validation failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Validation passed: ${projectDirectory}`);
