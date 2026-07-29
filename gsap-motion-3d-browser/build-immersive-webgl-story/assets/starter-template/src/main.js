import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

const canvas = document.querySelector("[data-webgl]");
const progressLabel = document.querySelector("[data-progress]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const supportsWebGL = (() => {
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
})();

if (!supportsWebGL) document.documentElement.classList.add("no-webgl");

const lenis = new Lenis({
  duration: reducedMotion.matches ? 0 : 1,
  smoothWheel: !reducedMotion.matches,
});

lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.z = 8;

let renderer = null;

if (supportsWebGL) {
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
  } catch {
    document.documentElement.classList.add("no-webgl");
  }
}

// STARTER_PLACEHOLDER: replace with the selected scene architecture and state.
const story = { progress: 0 };

function updateSize() {
  if (!renderer) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const dprCap = width <= 720 ? 1.25 : 1.75;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, dprCap));
  renderer.setSize(width, height, false);
}

function render() {
  if (!renderer) return;
  renderer.render(scene, camera);
}

ScrollTrigger.create({
  trigger: "[data-story]",
  start: "top top",
  end: "bottom bottom",
  onUpdate: ({ progress }) => {
    story.progress = progress;
    progressLabel.textContent = `${Math.round(progress * 100)}%`;
  },
});

let resizeFrame = 0;
window.addEventListener(
  "resize",
  () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      updateSize();
      ScrollTrigger.refresh();
    });
  },
  { passive: true },
);

canvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  document.documentElement.classList.add("no-webgl");
  renderer?.setAnimationLoop(null);
});

canvas.addEventListener("webglcontextrestored", () => {
  document.documentElement.classList.remove("no-webgl");
  updateSize();
  renderer?.setAnimationLoop(render);
});

document.addEventListener("visibilitychange", () => {
  if (!renderer) return;
  renderer.setAnimationLoop(document.hidden ? null : render);
});

document.fonts?.ready.then(() => ScrollTrigger.refresh());
updateSize();
renderer?.setAnimationLoop(render);
