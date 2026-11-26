#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uViewport;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform float uProgress;
uniform float uDirection;
uniform float uIntensity;
uniform float uSpeed;
uniform float uDistortion;
uniform float uRefraction;
uniform float uChromatic;
uniform float uClarity;
uniform float uEdgeGlow;
uniform float uFlow;

vec3 coverVideo(sampler2D source, vec2 uv, vec2 size) {
  float scale = max(uViewport.x / size.x, uViewport.y / size.y);
  vec2 local = (uv - 0.5) * uViewport / (size * scale) + 0.5;
  return texture(source, clamp(local, 0.0, 1.0)).rgb;
}

void main() {
  float aspect = uViewport.x / uViewport.y;
  vec2 metric = vec2(aspect, 1.0);
  vec2 point = (vUv - 0.5) * metric;
  float distanceFromCenter = length(point);
  float maxRadius = length(0.5 * metric);
  float radial = distanceFromCenter / maxRadius;

  // Each pixel fades over most of the transition. The corners start a little
  // later than the center, so there is no hard circular wipe.
  float delay = radial * 0.22;
  float reveal = smoothstep(delay, delay + 0.78, uProgress);
  float life = 4.0 * reveal * (1.0 - reveal);
  // A single soft lens that gently swells and bends as the images blend.
  float time = uProgress * uSpeed * 2.6 * uDirection;
  vec2 shape = point / maxRadius;
  shape.x += 0.12 * uDistortion * sin(shape.y * 2.5 + time) * life;
  shape.y += 0.08 * uDistortion * sin(shape.x * 2.2 - time * 0.7) * life;
  shape *= vec2(0.90, 1.10);
  float radius = mix(0.18, 1.04, uProgress);
  float edge = length(shape) - radius;
  float band = edge * max(uClarity, 0.25) / 0.34;
  float lens = exp(-band * band) * life;
  vec2 normal = shape / max(length(shape), 0.14);
  vec2 flow = vec2(sin(shape.y * 2.5 + time), cos(shape.x * 2.1 - time));
  vec2 shift = (normal * 0.050 * uRefraction + flow * 0.012 * uFlow)
               * lens * uIntensity / metric;
  vec2 dispersion = normal * 0.007 * uChromatic * lens / metric;

  vec3 outgoing = coverVideo(uFrom, vUv + shift * 0.6, uFromSize);
  vec2 incomingUv = vUv - shift;
  vec3 incoming = coverVideo(uTo, incomingUv, uToSize);
  incoming.r = coverVideo(uTo, incomingUv + dispersion, uToSize).r;
  incoming.b = coverVideo(uTo, incomingUv - dispersion, uToSize).b;

  vec3 color = mix(outgoing, incoming, reveal);
  float glint = smoothstep(-0.5, 0.8, dot(normal, vec2(-0.6, 0.8)));
  float rim = 1.0 - smoothstep(0.0, 0.15, abs(edge));
  color += (1.0 - color) * rim * lens * glint * 0.045 * uEdgeGlow;
  outColor = vec4(color, 1.0);
}
