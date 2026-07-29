export function createWebGLField({
  canvas,
  fragmentSource,
  pointerTarget = canvas,
  staticTime = 3.5,
  dprCap = 1.5,
  renderScale = 0.8,
  onError = console.error
}) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "high-performance"
  });

  if (!gl) {
    onError(new Error("WebGL2 is unavailable"));
    return null;
  }

  const vertexSource = `#version 300 es
  void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
  }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const error = new Error(gl.getShaderInfoLog(shader) || "Shader compilation failed");
      gl.deleteShader(shader);
      throw error;
    }
    return shader;
  }

  let program;
  try {
    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "Program linking failed");
    }
  } catch (error) {
    onError(error);
    return null;
  }

  gl.useProgram(program);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const uniforms = {
    resolution: uniform("uResolution"),
    time: uniform("uTime"),
    pointer: uniform("uPointer"),
    scroll: uniform("uScroll"),
    state: uniform("uState")
  };

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scroll = 0;
  let state = 0;
  let running = false;
  let visible = true;
  let frameId = 0;

  function currentScale() {
    return typeof renderScale === "function" ? renderScale() : renderScale;
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, dprCap);
    const scale = currentScale();
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr * scale));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  function draw(milliseconds = 0) {
    resize();
    pointer.x += (pointer.targetX - pointer.x) * 0.065;
    pointer.y += (pointer.targetY - pointer.y) * 0.065;

    if (uniforms.resolution) gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    if (uniforms.time) gl.uniform1f(uniforms.time, reducedMotion ? staticTime : milliseconds * 0.001);
    if (uniforms.pointer) gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
    if (uniforms.scroll) gl.uniform1f(uniforms.scroll, scroll);
    if (uniforms.state) gl.uniform1f(uniforms.state, state);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(milliseconds) {
    if (!running || !visible || document.hidden) return;
    draw(milliseconds);
    frameId = requestAnimationFrame(frame);
  }

  function start() {
    if (reducedMotion) {
      draw(staticTime * 1000);
      return;
    }
    if (!running) {
      running = true;
      frameId = requestAnimationFrame(frame);
    }
  }

  function stop() {
    running = false;
    cancelAnimationFrame(frameId);
  }

  function onPointer(event) {
    const rect = pointerTarget.getBoundingClientRect();
    pointer.targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.targetY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
  }

  pointerTarget.addEventListener("pointermove", onPointer, { passive: true });

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      cancelAnimationFrame(frameId);
    } else if (reducedMotion) {
      draw(staticTime * 1000);
    } else if (running) {
      frameId = requestAnimationFrame(frame);
    } else {
      start();
    }
  }, { threshold: 0.01 });

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reducedMotion) draw(staticTime * 1000);
  });

  intersectionObserver.observe(canvas);
  resizeObserver.observe(canvas);

  const onVisibility = () => {
    if (document.hidden) cancelAnimationFrame(frameId);
    else if (running && visible) frameId = requestAnimationFrame(frame);
  };

  const onContextLost = (event) => {
    event.preventDefault();
    stop();
    onError(new Error("WebGL context lost"));
  };

  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onContextLost);

  start();

  return {
    gl,
    draw,
    start,
    stop,
    setScroll(value) { scroll = value; },
    setState(value) { state = value; },
    destroy() {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      pointerTarget.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteProgram(program);
    }
  };
}
