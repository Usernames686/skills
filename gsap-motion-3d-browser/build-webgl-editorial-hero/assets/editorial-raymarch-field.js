export const EDITORIAL_RAYMARCH_FRAGMENT = `#version 300 es
precision highp float;

out vec4 outColor;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uScroll;
uniform float uState;

mat2 rotate2d(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, -s, s, c);
}

vec3 palette(float t, float phase) {
  vec3 offset = vec3(0.02, 0.23, 0.52) + phase;
  return 0.57 + 0.36 * cos(6.2831853 * (t + offset));
}

float field(vec3 p) {
  float time = uTime * 0.19;
  p.xy += uPointer * 0.58;
  p.xz *= rotate2d(0.12 * sin(time * 0.7));
  p += 0.3 * vec3(
    sin(p.z * 1.35 + time),
    sin(p.x * 1.18 - time * 0.82),
    sin(p.y * 1.46 + time * 0.56)
  );

  vec3 q = p * 1.42 + vec3(0.0, 0.0, time * 0.72);
  float periodic = dot(sin(q), cos(q.yzx));
  float folded = abs(periodic + 0.16 * sin(q.x * 1.7 - q.z));
  return folded / 1.55 - 0.052;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.0019, 0.0);
  return normalize(vec3(
    field(p + e.xyy) - field(p - e.xyy),
    field(p + e.yxy) - field(p - e.yxy),
    field(p + e.yyx) - field(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uResolution) / min(uResolution.x, uResolution.y);
  float phase = uState * 0.22;
  vec3 rayOrigin = vec3(0.0, 0.0, 2.55 + uScroll * 0.12);
  vec3 rayDirection = normalize(vec3(uv, -1.48));

  float travel = 0.0;
  bool hit = false;
  for (int i = 0; i < 80; i++) {
    float distance = field(rayOrigin + rayDirection * travel);
    if (distance < 0.0019) {
      hit = true;
      break;
    }
    travel += distance * 0.82;
    if (travel > 9.5) break;
  }

  vec3 color = vec3(0.022, 0.016, 0.052);
  color += palette(phase + 0.63, phase) * 0.028;

  if (hit) {
    vec3 point = rayOrigin + rayDirection * travel;
    vec3 normal = normalAt(point);
    vec3 lightA = normalize(vec3(0.52, 0.82, 0.64));
    vec3 lightB = normalize(vec3(-0.7, 0.2, 0.48));
    float diffuse = max(dot(normal, lightA), 0.0);
    float fill = max(dot(normal, lightB), 0.0);
    float fresnel = pow(1.0 - max(dot(-rayDirection, normal), 0.0), 3.2);
    float colorPhase = point.z * 0.1 + travel * 0.065 + uTime * 0.018 + phase;
    vec3 base = palette(colorPhase, phase);
    vec3 rim = palette(fresnel + phase * 0.4, phase + 0.17);
    color = base * (0.11 + diffuse * 0.72 + fill * 0.16) + rim * fresnel * 0.82;
    color = mix(color, vec3(0.026, 0.018, 0.055), 1.0 - exp(-0.011 * travel * travel));
  }

  color *= 0.9;
  color *= 1.0 - 0.44 * dot(uv * 0.7, uv * 0.7);
  color = pow(max(color, 0.0), vec3(0.4545));
  outColor = vec4(color, 1.0);
}`;
