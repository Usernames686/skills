#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const projectArgument = process.argv.slice(2).find((argument) => !argument.startsWith("--"));

if (!projectArgument) {
  console.error("Usage: node validate-project.mjs /absolute/project/path");
  process.exit(1);
}

const projectDirectory = resolve(projectArgument);
const failures = [];
const warnings = [];
const ignoredDirectories = new Set(["node_modules", "dist", ".git", ".vite"]);
const sourceExtensions = new Set([
  ".css",
  ".frag",
  ".glsl",
  ".htm",
  ".html",
  ".js",
  ".jsx",
  ".mjs",
  ".scss",
  ".ts",
  ".tsx",
  ".vert",
  ".vue",
]);

function collectFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    if (ignoredDirectories.has(name)) return [];
    const path = join(directory, name);
    return statSync(path).isDirectory() ? collectFiles(path) : [path];
  });
}

function readCombined(paths) {
  return paths.map((path) => readFileSync(path, "utf8")).join("\n");
}

function addCheck(passed, message) {
  if (!passed) failures.push(message);
}

if (!existsSync(projectDirectory) || !statSync(projectDirectory).isDirectory()) {
  failures.push(`Project directory not found: ${projectDirectory}`);
}

const requiredFiles = ["package.json", "index.html"];
for (const relativePath of requiredFiles) {
  if (!existsSync(join(projectDirectory, relativePath))) {
    failures.push(`Missing ${relativePath}`);
  }
}

if (failures.length === 0) {
  let packageJson;
  try {
    packageJson = JSON.parse(readFileSync(join(projectDirectory, "package.json"), "utf8"));
  } catch (error) {
    failures.push(`Invalid package.json: ${error.message}`);
  }

  if (packageJson) {
    const dependencies = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    };

    if (!packageJson.scripts?.build) failures.push("Missing production build script");

    const allFiles = collectFiles(projectDirectory);
    const sourceFiles = allFiles.filter((path) => sourceExtensions.has(extname(path)));
    const markupFiles = sourceFiles.filter((path) =>
      [".htm", ".html", ".jsx", ".tsx", ".vue"].includes(extname(path)),
    );
    const scriptFiles = sourceFiles.filter((path) =>
      [".frag", ".glsl", ".js", ".jsx", ".mjs", ".ts", ".tsx", ".vert", ".vue"].includes(
        extname(path),
      ),
    );
    const styleFiles = sourceFiles.filter((path) =>
      [".css", ".scss", ".vue"].includes(extname(path)),
    );

    addCheck(scriptFiles.length > 0, "Missing authored script source");
    addCheck(styleFiles.length > 0, "Missing authored style source");

    const markup = readCombined(markupFiles);
    const scripts = readCombined(scriptFiles);
    const styles = readCombined(styleFiles);
    const combinedSource = `${markup}\n${scripts}\n${styles}`;
    const rawWebGL =
      /getContext\(\s*["']webgl2["']/.test(scripts) ||
      /createWebGLField/.test(scripts);
    const usesScrollTrigger = /\bScrollTrigger\b/.test(scripts);
    const usesNativeScroll =
      /addEventListener\(\s*["']scroll["']/.test(scripts) ||
      /\bonscroll\b/.test(scripts) ||
      /\bIntersectionObserver\b/.test(scripts);
    const usesCssScrollChoreography =
      /position\s*:\s*sticky/.test(styles) ||
      /(?:scroll|view)-timeline(?:-name)?\s*:/.test(styles) ||
      /animation-timeline\s*:/.test(styles);

    if (usesScrollTrigger && !dependencies.gsap) {
      failures.push("ScrollTrigger is used but the gsap dependency is missing");
    }

    addCheck(
      Boolean(dependencies.three) || rawWebGL,
      "Missing Three.js dependency or an authored raw WebGL2 renderer",
    );
    addCheck(
      /<canvas\b/i.test(markup) || /createElement\(\s*["']canvas["']/.test(scripts),
      "Missing a dedicated visual-stage canvas",
    );
    addCheck(
      usesScrollTrigger || usesNativeScroll || usesCssScrollChoreography,
      "Missing scroll choreography (ScrollTrigger, native scroll, IntersectionObserver, sticky positioning, or CSS scroll timeline)",
    );
    addCheck(
      /setPixelRatio/.test(scripts) ||
        (/devicePixelRatio/.test(scripts) && /(dprCap|pixelRatioCap|mobileDprCap)/.test(scripts)),
      "Missing an explicit device-pixel-ratio cap",
    );
    addCheck(/visibilitychange/.test(scripts), "Missing hidden-document render pause");
    addCheck(/webglcontextlost/.test(scripts), "Missing WebGL context-loss handling");
    addCheck(/webglcontextrestored/.test(scripts), "Missing WebGL context-restoration handling");
    addCheck(
      /prefers-reduced-motion/.test(combinedSource),
      "Missing reduced-motion behavior",
    );
    addCheck(
      /(no-webgl|webgl-fallback|data-fallback|supportsWebGL)/i.test(combinedSource),
      "Missing a visible no-WebGL fallback path",
    );
    addCheck(/position\s*:\s*fixed/.test(styles), "Visual stage lacks fixed positioning");
    addCheck(
      /overflow-x\s*:\s*(hidden|clip)/.test(styles),
      "Missing horizontal-overflow protection",
    );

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
      scripts.includes("IcosahedronGeometry") &&
      scripts.includes("TorusKnotGeometry") &&
      scripts.includes("PointsMaterial")
    ) {
      warnings.push(
        "Possible generic demo fingerprint: icosahedron + torus knot + point cloud; confirm all three are conceptually necessary",
      );
    }

    const authoredVisualSignals = [
      /ShaderMaterial/,
      /fragmentShader/,
      /createWebGLField/,
      /getContext\(\s*["']webgl2["']/,
      /GLTFLoader/,
      /VideoTexture/,
      /TextureLoader/,
      /CanvasTexture/,
      /InstancedMesh/,
      /\.glb\b/i,
      /\.gltf\b/i,
      /\.mp4\b/i,
      /\.webm\b/i,
    ];

    if (!authoredVisualSignals.some((pattern) => pattern.test(combinedSource))) {
      warnings.push(
        "No authored model, media, shader, texture, or instanced scene signal detected; confirm the primary visual is not placeholder primitive geometry",
      );
    }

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

      for (const url of new Set(runtimeUrls)) {
        warnings.push(`Remote runtime URL in ${relative(projectDirectory, path)}: ${url}`);
      }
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
