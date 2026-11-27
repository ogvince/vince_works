#version 300 es
precision highp float;

uniform float uTime;
uniform float uAspect;
uniform float uFrequency;
uniform float uSpeed;
in vec2 vUv;
out vec4 fragColor;

// Local gradient noise: no remote shader imports at runtime.
vec3 gradient(vec3 p) {
  vec3 seed = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return normalize(fract(sin(seed) * 43758.5453) * 2.0 - 1.0);
}

float noise(vec3 p) {
  vec3 cell = floor(p);
  vec3 f = fract(p);
  vec3 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(
      mix(dot(gradient(cell), f), dot(gradient(cell + vec3(1, 0, 0)), f - vec3(1, 0, 0)), w.x),
      mix(dot(gradient(cell + vec3(0, 1, 0)), f - vec3(0, 1, 0)), dot(gradient(cell + vec3(1, 1, 0)), f - vec3(1, 1, 0)), w.x),
      w.y
    ),
    mix(
      mix(dot(gradient(cell + vec3(0, 0, 1)), f - vec3(0, 0, 1)), dot(gradient(cell + vec3(1, 0, 1)), f - vec3(1, 0, 1)), w.x),
      mix(dot(gradient(cell + vec3(0, 1, 1)), f - vec3(0, 1, 1)), dot(gradient(cell + vec3(1, 1, 1)), f - vec3(1, 1, 1)), w.x),
      w.y
    ),
    w.z
  );
}

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec3 p = vec3(uv * uFrequency, uTime * uSpeed);
  float field = noise(p) + 0.28 * noise(p * 1.9 + vec3(6.2, 3.7, 1.4));
  float brightness = smoothstep(-0.38, 0.48, field);
  fragColor = vec4(vec3(brightness), 1.0);
}
