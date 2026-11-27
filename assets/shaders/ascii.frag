#version 300 es
// Adapted from the Codrops OGL ASCII tutorial. See THIRD_PARTY_NOTICES.md.
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform float uCellSize;
uniform sampler2D uTexture;
out vec4 fragColor;

vec3 heatmap(float value) {
  // Saturated spectrum: violet/blue -> cyan -> green -> yellow -> red.
  float hue = mix(0.72, 0.0, value);
  vec3 channels = abs(fract(vec3(hue) + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return clamp(channels - 1.0, 0.0, 1.0);
}

float character(int glyph, vec2 p) {
  p = floor(p * vec2(-4.0, 4.0) + 2.5);
  if (clamp(p.x, 0.0, 4.0) == p.x && clamp(p.y, 0.0, 4.0) == p.y) {
    int bit = int(p.x + 5.0 * p.y);
    return float((glyph >> bit) & 1);
  }
  return 0.0;
}

void main() {
  vec2 pixel = gl_FragCoord.xy;
  vec2 sampleUv = (floor(pixel / uCellSize) + 0.5) * uCellSize / uResolution;
  float brightness = texture(uTexture, sampleUv).r;

  int glyph = 4096;                 // .
  if (brightness > 0.2) glyph = 65600;    // :
  if (brightness > 0.3) glyph = 163153;   // *
  if (brightness > 0.4) glyph = 15255086; // o
  if (brightness > 0.5) glyph = 13121101; // &
  if (brightness > 0.6) glyph = 15252014; // 8
  if (brightness > 0.7) glyph = 13195790; // @
  if (brightness > 0.8) glyph = 11512810; // #

  vec2 p = mod(pixel / (uCellSize * 0.5), 2.0) - 1.0;
  float ink = character(glyph, p) * mix(0.08, 0.95, brightness);
  fragColor = vec4(heatmap(brightness) * ink, 1.0);
}
