export function createWebGLField({
  canvas,
  fragmentSource,
  pointerTarget = canvas,
  staticTime = 3.5,
  dprCap = 1.75,
  mobileDprCap = 1.25,
  mobileBreakpoint = 720,
  renderScale = 0.8,
  onError = console.error,
}) {
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new TypeError("createWebGLField requires a canvas element");
  }

  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "high-performance",
  });

  if (!gl) {
    onError(new Error("WebGL2 is unavailable"));
    return null;
  }

  const vertexSource = `#version 300 es
  void main() {
    vec2 position = vec2(
      float((gl_VertexID << 1) & 2),
      float(gl_VertexID & 2)
    );
    gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
  }`;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let program = null;
  let uniforms = null;
  let scroll = 0;
  let state = 0;
  let running = false;
  let visible = true;
  let contextLost = false;
  let frameId = 0;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader) || "Shader compilation failed";
      gl.deleteShader(shader);
      throw new Error(message);
    }

    return shader;
  }

  function buildProgram() {
    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    const nextProgram = gl.createProgram();
    gl.attachShader(nextProgram, vertex);
    gl.attachShader(nextProgram, fragment);
    gl.linkProgram(nextProgram);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);

    if (!gl.getProgramParameter(nextProgram, gl.LINK_STATUS)) {
      const message = gl.getProgramInfoLog(nextProgram) || "Program linking failed";
      gl.deleteProgram(nextProgram);
      throw new Error(message);
    }

    if (program) gl.deleteProgram(program);
    program = nextProgram;
    gl.useProgram(program);
    uniforms = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      pointer: gl.getUniformLocation(program, "uPointer"),
      scroll: gl.getUniformLocation(program, "uScroll"),
      state: gl.getUniformLocation(program, "uState"),
    };
  }

  try {
    buildProgram();
  } catch (error) {
    onError(error);
    return null;
  }

  function currentRenderScale() {
    return typeof renderScale === "function" ? renderScale() : renderScale;
  }

  function resize() {
    if (contextLost) return;
    const cap = window.innerWidth <= mobileBreakpoint ? mobileDprCap : dprCap;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    const scale = currentRenderScale();
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr * scale));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr * scale));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  function draw(milliseconds = window.performance.now()) {
    if (contextLost || !program || !uniforms) return;
    resize();
    gl.useProgram(program);

    pointer.x += (pointer.targetX - pointer.x) * 0.065;
    pointer.y += (pointer.targetY - pointer.y) * 0.065;

    if (uniforms.resolution) {
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    }
    if (uniforms.time) {
      const time = reducedMotionQuery.matches ? staticTime : milliseconds * 0.001;
      gl.uniform1f(uniforms.time, time);
    }
    if (uniforms.pointer) gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
    if (uniforms.scroll) gl.uniform1f(uniforms.scroll, scroll);
    if (uniforms.state) gl.uniform1f(uniforms.state, state);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function schedule() {
    if (
      frameId === 0 &&
      running &&
      visible &&
      !document.hidden &&
      !contextLost &&
      !reducedMotionQuery.matches
    ) {
      frameId = window.requestAnimationFrame(frame);
    }
  }

  function frame(milliseconds) {
    frameId = 0;
    if (!running || !visible || document.hidden || contextLost) return;
    draw(milliseconds);
    schedule();
  }

  function start() {
    running = true;
    if (reducedMotionQuery.matches) draw(staticTime * 1000);
    else schedule();
  }

  function stop() {
    running = false;
    window.cancelAnimationFrame(frameId);
    frameId = 0;
  }

  function onPointerMove(event) {
    const bounds = pointerTarget.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;
    pointer.targetX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.targetY = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  }

  function onVisibilityChange() {
    if (document.hidden) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    } else {
      schedule();
    }
  }

  function onMotionPreferenceChange() {
    window.cancelAnimationFrame(frameId);
    frameId = 0;
    if (reducedMotionQuery.matches) draw(staticTime * 1000);
    else schedule();
  }

  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    window.cancelAnimationFrame(frameId);
    frameId = 0;
    onError(new Error("WebGL context lost"));
  }

  function onContextRestored() {
    contextLost = false;
    try {
      program = null;
      buildProgram();
      resize();
      if (reducedMotionQuery.matches) draw(staticTime * 1000);
      else schedule();
    } catch (error) {
      contextLost = true;
      onError(error);
    }
  }

  pointerTarget.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  reducedMotionQuery.addEventListener?.("change", onMotionPreferenceChange);

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    } else if (reducedMotionQuery.matches) {
      draw(staticTime * 1000);
    } else {
      schedule();
    }
  }, { threshold: 0.01 });

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reducedMotionQuery.matches) draw(staticTime * 1000);
  });

  intersectionObserver.observe(canvas);
  resizeObserver.observe(canvas);
  start();

  return {
    gl,
    draw,
    resize,
    start,
    stop,
    setScroll(value) {
      scroll = value;
      if (reducedMotionQuery.matches) draw(staticTime * 1000);
    },
    setState(value) {
      state = value;
      if (reducedMotionQuery.matches) draw(staticTime * 1000);
    },
    destroy() {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      pointerTarget.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      reducedMotionQuery.removeEventListener?.("change", onMotionPreferenceChange);
      if (program && !contextLost) gl.deleteProgram(program);
      program = null;
      uniforms = null;
    },
  };
}
