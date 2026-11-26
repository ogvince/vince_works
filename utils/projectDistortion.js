import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl';
import vertex from '~/assets/shaders/fullscreen.vert?raw';
import fragment from '~/assets/shaders/project-refraction.frag?raw';

const glassSettings = {
  uIntensity: 1,
  uSpeed: 1,
  uDistortion: 1.25,
  uRefraction: 1.5,
  uChromatic: 0.18,
  uClarity: 1,
  uEdgeGlow: 1.5,
  uFlow: 1.2,
};
const durationMs = 1000;

export function createProjectDistortion(canvas) {
  const renderer = new Renderer({ canvas, dpr: 1, webgl: 2, alpha: false, depth: false, powerPreference: 'low-power' });
  const gl = renderer.gl;
  const loseContext = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
  if (!renderer.isWebgl2) {
    loseContext();
    throw new Error('WebGL 2 unavailable');
  }

  const geometry = new Triangle(gl);
  const textures = [new Texture(gl, { generateMipmaps: false }), new Texture(gl, { generateMipmaps: false })];
  const uniforms = {
    uFrom: { value: textures[0] },
    uTo: { value: textures[1] },
    uFromSize: { value: [1, 1] },
    uToSize: { value: [1, 1] },
    uViewport: { value: [1, 1] },
    uProgress: { value: 0 },
    uDirection: { value: 1 },
    ...Object.fromEntries(Object.entries(glassSettings).map(([name, value]) => [name, { value }])),
  };
  const program = new Program(gl, { vertex, fragment, uniforms, depthTest: false, depthWrite: false });
  const mesh = new Mesh(gl, { geometry, program });
  let frame = 0;
  let finish = null;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    canvas.classList.remove('is-distorting');
    const complete = finish;
    finish = null;
    complete?.();
  }

  function destroy() {
    stop();
    canvas.removeEventListener('webglcontextlost', stop);
    textures.forEach(texture => gl.deleteTexture(texture.texture));
    program.remove();
    geometry.remove();
    loseContext();
  }

  if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) {
    destroy();
    throw new Error('Unable to link the project distortion shader');
  }
  canvas.addEventListener('webglcontextlost', stop);

  function play(from, to, direction, complete) {
    stop();
    finish = complete;
    const { clientWidth, clientHeight } = canvas.parentElement;
    if (gl.isContextLost() || !clientWidth || !clientHeight) return stop();

    // Keep the frames still during the refraction, so each texture uploads once.
    textures[0].image = from;
    textures[1].image = to;
    textures.forEach(texture => { texture.needsUpdate = true; });
    uniforms.uFromSize.value = [from.videoWidth, from.videoHeight];
    uniforms.uToSize.value = [to.videoWidth, to.videoHeight];
    uniforms.uViewport.value = [clientWidth, clientHeight];
    uniforms.uDirection.value = direction;
    const pixelScale = Math.min(1, 1600 / Math.max(clientWidth, clientHeight));
    renderer.setSize(Math.round(clientWidth * pixelScale), Math.round(clientHeight * pixelScale));
    // OGL sets inline dimensions for its drawing buffer. CSS keeps the canvas at stage size.
    canvas.style.removeProperty('width');
    canvas.style.removeProperty('height');

    const start = performance.now();
    function draw(now) {
      const progress = Math.min(1, (now - start) / durationMs);
      if (progress >= 1 || gl.isContextLost()) return stop();
      uniforms.uProgress.value = progress;
      renderer.render({ scene: mesh });
      canvas.classList.add('is-distorting');
      frame = requestAnimationFrame(draw);
    }

    try {
      draw(start);
    } catch {
      stop();
    }
  }

  return { play, stop, destroy };
}
