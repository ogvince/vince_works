<template>
  <div class="ascii-background" aria-hidden="true">
    <canvas ref="canvas" :class="{ 'is-ready': ready }" />
  </div>
</template>

<script setup>
import { nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { Renderer, Triangle, Program, Mesh, RenderTarget } from 'ogl';
import vertex from '~/assets/shaders/fullscreen.vert?raw';
import noiseFragment from '~/assets/shaders/noise.frag?raw';
import asciiFragment from '~/assets/shaders/ascii.frag?raw';

const props = defineProps({ paused: { type: Boolean, default: false } });
const canvas = ref(null);
const ready = ref(false);
let dispose = () => {};

onMounted(async () => {
  // Nuxt 3.5 mounts the client-only template on the next render tick.
  await nextTick();
  const surface = canvas.value;
  if (!surface) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let lastFrame = 0;
  let elapsed = 12;
  let contextLost = false;
  const resources = [];

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
  };
  dispose = () => {
    stop();
    resources.splice(0).reverse().forEach(release => release());
  };

  // Keep a plain black background when WebGL 2 is unavailable.
  try {
    const renderer = new Renderer({
      canvas: surface,
      dpr: 1, // Crisp ASCII at a bounded GPU cost, including on retina phones.
      webgl: 2,
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    const gl = renderer.gl;
    resources.push(() => gl.getExtension('WEBGL_lose_context')?.loseContext());
    if (!renderer.isWebgl2) {
      dispose();
      return;
    }

    const geometry = new Triangle(gl);
    resources.push(() => geometry.remove());
    const target = new RenderTarget(gl, { width: 1, height: 1, depth: false });
    resources.push(() => {
      gl.deleteTexture(target.texture.texture);
      gl.deleteFramebuffer(target.buffer);
    });
    const noiseProgram = new Program(gl, {
      vertex,
      fragment: noiseFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: elapsed },
        uAspect: { value: 1 },
        uFrequency: { value: 3.2 },
        uSpeed: { value: 0.12 },
      },
    });
    resources.push(() => noiseProgram.remove());
    const asciiProgram = new Program(gl, {
      vertex,
      fragment: asciiFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTexture: { value: target.texture },
        uResolution: { value: [1, 1] },
        uCellSize: { value: 12 },
      },
    });
    resources.push(() => asciiProgram.remove());
    if (![noiseProgram, asciiProgram].every(program => gl.getProgramParameter(program.program, gl.LINK_STATUS))) {
      throw new Error('Unable to compile the ASCII shaders.');
    }
    const noiseMesh = new Mesh(gl, { geometry, program: noiseProgram });
    const asciiMesh = new Mesh(gl, { geometry, program: asciiProgram });

    const render = () => {
      if (contextLost) return;
      noiseProgram.uniforms.uTime.value = elapsed;
      renderer.render({ scene: noiseMesh, target });
      renderer.render({ scene: asciiMesh });
      ready.value = true;
    };
    const resize = () => {
      const { width, height } = surface.parentElement.getBoundingClientRect();
      if (!width || !height || contextLost) return;
      const cellSize = width < 700 ? 10 : 12;
      renderer.setSize(Math.round(width), Math.round(height));
      // One noise sample per character, rather than per screen pixel.
      target.setSize(Math.ceil(width / cellSize), Math.ceil(height / cellSize));
      noiseProgram.uniforms.uAspect.value = width / height;
      asciiProgram.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
      asciiProgram.uniforms.uCellSize.value = cellSize;
      render();
    };
    const update = (time) => {
      frame = requestAnimationFrame(update);
      if (lastFrame && time - lastFrame < 1000 / 30) return;
      if (lastFrame) elapsed += Math.min((time - lastFrame) / 1000, 0.1);
      lastFrame = time;
      render();
    };
    const syncMotion = () => {
      stop();
      if (document.hidden || contextLost) return;
      render();
      if (!motion.matches && !props.paused) frame = requestAnimationFrame(update);
    };
    const onContextLost = () => {
      contextLost = true;
      ready.value = false;
      stop();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(surface.parentElement);
    resources.push(() => observer.disconnect());
    motion.addEventListener('change', syncMotion);
    resources.push(watch(() => props.paused, syncMotion));
    resources.push(() => motion.removeEventListener('change', syncMotion));
    document.addEventListener('visibilitychange', syncMotion);
    resources.push(() => document.removeEventListener('visibilitychange', syncMotion));
    surface.addEventListener('webglcontextlost', onContextLost);
    resources.push(() => surface.removeEventListener('webglcontextlost', onContextLost));
    resize();
    syncMotion();
  } catch (error) {
    ready.value = false;
    dispose();
    console.warn('ASCII background unavailable; keeping the black background.', error);
  }
});

onBeforeUnmount(() => dispose());
</script>

<style scoped>
.ascii-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background: #000;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
  opacity: 0;
}

canvas.is-ready {
  opacity: 1;
}
</style>
