import React, { useEffect, useRef } from 'react';

export type RaysOrigin =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'left'
  | 'right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface LightRaysProps {
  raysOrigin?: RaysOrigin;
  raysColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  glow?: number;
  haze?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  rayDensity?: number;
  tilt?: number;
  raySharpness?: number;
  atmosphere?: number;
  intensity?: number;
  fadeDistance?: number;
  saturation?: number;
  noiseAmount?: number;
  distortion?: number;
  pulsating?: boolean;
  cursorShadow?: boolean;
  clickPulse?: boolean;
  intro?: boolean;
  lightMode?: boolean;
  opacity?: number;
  className?: string;
}

const PIXEL_BUDGET_DESKTOP = 1.2e6;
const PIXEL_BUDGET_MOBILE = 480000;
const MAX_PULSES = 4;

const ORIGINS: Record<RaysOrigin, { anchor: [number, number]; dir: [number, number] }> = {
  'top-left': { anchor: [0, -0.18], dir: [0, 1] },
  'top-center': { anchor: [0.5, -0.18], dir: [0, 1] },
  'top-right': { anchor: [1, -0.18], dir: [0, 1] },
  left: { anchor: [-0.18, 0.5], dir: [1, 0] },
  right: { anchor: [1.18, 0.5], dir: [-1, 0] },
  'bottom-left': { anchor: [0, 1.18], dir: [0, -1] },
  'bottom-center': { anchor: [0.5, 1.18], dir: [0, -1] },
  'bottom-right': { anchor: [1, 1.18], dir: [0, -1] },
};

const VERTEX_SHADER = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uSource;
uniform vec2 uAim;
uniform float uReach;
uniform vec3 uColor;
uniform float uSpread;
uniform float uLength;
uniform float uFade;
uniform float uSaturation;
uniform float uPulsating;
uniform float uNoise;
uniform float uDistortion;
uniform float uDensity;
uniform float uSharpness;
uniform float uGlow;
uniform float uHaze;
uniform float uAtmosphere;
uniform float uIntensity;
uniform vec4 uShadow;
uniform vec4 uPulses[${MAX_PULSES}];
uniform vec2 uIntro;
uniform float uLight;
uniform float uOpacity;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x),
    w.y
  );
}

void main() {
  vec2 res = max(uResolution, vec2(1.0));
  vec2 uv = vec2(gl_FragCoord.x / res.x, 1.0 - gl_FragCoord.y / res.y);
  vec2 aspect = vec2(res.x / res.y, 1.0);

  vec2 p = uv * aspect;
  vec2 source = uSource * aspect;
  vec2 aimRaw = vec2(uAim.x * aspect.x, uAim.y * aspect.y);
  vec2 aimDir = length(aimRaw) > 1e-5 ? normalize(aimRaw) : vec2(0.0, 1.0);

  vec2 rel = p - source;
  float dist = length(rel);
  vec2 dir = dist > 1e-5 ? rel / dist : aimDir;

  float cosTheta = clamp(dot(dir, aimDir), -1.0, 1.0);
  float angle = atan(dir.y * aimDir.x - dir.x * aimDir.y, cosTheta);

  float spreadRad = mix(0.22, 1.32, clamp(uSpread, 0.05, 1.5));
  float cone = smoothstep(spreadRad, spreadRad * 0.08, abs(angle));

  float t = uTime;
  float freq = 8.0 + max(uDensity, 0.2) * 11.0;
  float distort = uDistortion * 0.35 * sin(dist * 3.0 - t * 1.4 + angle * 4.0);

  float r1 = 0.5 + 0.5 * cos(angle * freq + distort + t * 0.65);
  float r2 = 0.5 + 0.5 * cos(angle * (freq * 1.73) - t * 0.92 + 1.9);
  float r3 = 0.5 + 0.5 * cos(angle * (freq * 2.61) + t * 0.48 + 4.1);
  float rawStreak = r1 * 0.52 + r2 * 0.32 + r3 * 0.16;

  float sharpPow = mix(1.05, 4.0, clamp(uSharpness, 0.0, 1.0));
  float streak = pow(clamp(rawStreak, 0.0, 1.0), sharpPow);

  float maxLen = max(0.4, uLength * uReach * 0.55);
  float distNorm = clamp(dist / maxLen, 0.0, 1.0);
  float lengthAtten = pow(1.0 - distNorm, mix(1.05, 2.35, clamp(uFade, 0.0, 1.5)));
  float nearRamp = smoothstep(0.02, 0.2, dist);

  float sourceGlow = uGlow * exp(-dist * mix(2.3, 1.15, clamp(uSpread, 0.0, 1.5))) * (0.45 + 0.55 * max(cosTheta, 0.0));
  float hazeGlow = uHaze * max(uAtmosphere, 0.0) * cone * lengthAtten * 0.62;
  float beams = streak * cone * lengthAtten * nearRamp * (0.7 + 0.45 * max(uAtmosphere, 0.0));

  float shadowMask = 1.0;
  if (uShadow.z > 0.01) {
    vec2 curRel = uShadow.xy * aspect - source;
    float curDist = length(curRel);
    if (curDist > 0.06 && dist > curDist) {
      vec2 curDir = curRel / curDist;
      float curCos = clamp(dot(curDir, aimDir), -1.0, 1.0);
      float curAngle = atan(curDir.y * aimDir.x - curDir.x * aimDir.y, curCos);
      float angWidth = asin(clamp(uShadow.w / curDist, 0.01, 0.45));
      float dAng = abs(angle - curAngle);
      float inShadow = smoothstep(angWidth * 1.9, angWidth * 0.25, dAng);
      float shadowDepth = smoothstep(curDist, curDist + 0.14, dist);
      shadowMask = mix(1.0, 0.28, inShadow * shadowDepth * uShadow.z);
    }
  }

  float pulseSum = 0.0;
  for (int i = 0; i < ${MAX_PULSES}; i++) {
    vec4 pulse = uPulses[i];
    if (pulse.z >= 0.0 && pulse.z < 1.6) {
      float age = pulse.z;
      float waveRadius = age * 1.15;
      float dClick = length(p - pulse.xy * aspect);
      float ring = exp(-pow((dClick - waveRadius) * 9.0, 2.0)) * (1.0 - age / 1.6);
      pulseSum += ring * pulse.w;
    }
  }

  float pulseMod = mix(1.0, 0.84 + 0.16 * sin(t * 2.1), uPulsating);
  float introFade = mix(1.0, smoothstep(0.0, 1.0, uIntro.x), uIntro.y);
  float grain = (valueNoise(uv * 220.0 + t * 2.5) - 0.5) * uNoise * 0.08;

  float energy = ((beams + hazeGlow) * shadowMask + sourceGlow + pulseSum * (0.4 + 0.6 * cone)) * pulseMod * introFade;
  energy = max(0.0, energy * uIntensity + grain);

  float luma = dot(uColor, vec3(0.299, 0.587, 0.114));
  vec3 tint = mix(vec3(luma), uColor, clamp(uSaturation, 0.0, 2.0));
  vec3 coreHighlight = mix(tint, vec3(1.0), clamp(sourceGlow * 0.55 + beams * 0.28, 0.0, 0.72));
  vec3 finalColor = mix(coreHighlight, tint * 0.85, uLight);

  float alpha = clamp(energy * uOpacity, 0.0, 1.0);
  fragColor = vec4(finalColor * alpha, alpha);
}`;

function parseHexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.trim().replace('#', '');
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16) / 255;
    const g = parseInt(cleaned[1] + cleaned[1], 16) / 255;
    const b = parseInt(cleaned[2] + cleaned[2], 16) / 255;
    return [isNaN(r) ? 1 : r, isNaN(g) ? 1 : g, isNaN(b) ? 1 : b];
  }
  if (cleaned.length >= 6) {
    const r = parseInt(cleaned.slice(0, 2), 16) / 255;
    const g = parseInt(cleaned.slice(2, 4), 16) / 255;
    const b = parseInt(cleaned.slice(4, 6), 16) / 255;
    return [isNaN(r) ? 1 : r, isNaN(g) ? 1 : g, isNaN(b) ? 1 : b];
  }
  return [1, 1, 1];
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

interface PulseItem {
  x: number;
  y: number;
  startedAt: number;
  strength: number;
}

const LightRays: React.FC<LightRaysProps> = ({
  raysOrigin = 'top-center',
  raysColor = '#ffffff',
  raysSpeed = 1,
  lightSpread = 0.5,
  rayLength = 3,
  glow = 0.6,
  haze = 0.25,
  followMouse = true,
  mouseInfluence = 0.1,
  rayDensity = 1,
  tilt = 0,
  raySharpness = 0.35,
  atmosphere = 1,
  intensity = 1,
  fadeDistance = 1,
  saturation = 1,
  noiseAmount = 0,
  distortion = 0,
  pulsating = false,
  cursorShadow = true,
  clickPulse = true,
  intro = true,
  lightMode = false,
  opacity = 1,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const propsRef = useRef({
    raysOrigin,
    raysColor,
    raysSpeed,
    lightSpread,
    rayLength,
    glow,
    haze,
    followMouse,
    mouseInfluence,
    rayDensity,
    tilt,
    raySharpness,
    atmosphere,
    intensity,
    fadeDistance,
    saturation,
    noiseAmount,
    distortion,
    pulsating,
    cursorShadow,
    clickPulse,
    intro,
    lightMode,
    opacity,
  });

  propsRef.current = {
    raysOrigin,
    raysColor,
    raysSpeed,
    lightSpread,
    rayLength,
    glow,
    haze,
    followMouse,
    mouseInfluence,
    rayDensity,
    tilt,
    raySharpness,
    atmosphere,
    intensity,
    fadeDistance,
    saturation,
    noiseAmount,
    distortion,
    pulsating,
    cursorShadow,
    clickPulse,
    intro,
    lightMode,
    opacity,
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let gl: WebGL2RenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    const initWebGL = () => {
      try {
        const context = canvas.getContext('webgl2', {
          alpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          premultipliedAlpha: true,
          powerPreference: 'high-performance',
        });
        if (!context) return false;
        const prog = createProgram(context);
        if (!prog) return false;

        gl = context;
        program = prog;
        vao = context.createVertexArray();
        context.useProgram(prog);
        if (vao) context.bindVertexArray(vao);

        const names = [
          'uResolution',
          'uTime',
          'uSource',
          'uAim',
          'uReach',
          'uColor',
          'uSpread',
          'uLength',
          'uFade',
          'uSaturation',
          'uPulsating',
          'uNoise',
          'uDistortion',
          'uDensity',
          'uSharpness',
          'uGlow',
          'uHaze',
          'uAtmosphere',
          'uIntensity',
          'uShadow',
          'uIntro',
          'uLight',
          'uOpacity',
        ];
        uniforms = {};
        for (const n of names) {
          uniforms[n] = context.getUniformLocation(prog, n);
        }
        for (let i = 0; i < MAX_PULSES; i++) {
          uniforms[`uPulses[${i}]`] = context.getUniformLocation(prog, `uPulses[${i}]`);
        }
        return true;
      } catch {
        return false;
      }
    };

    const webglReady = initWebGL();
    if (!webglReady) {
      ctx2d = canvas.getContext('2d');
    }

    let rafId = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let simTime = 0;
    let introProgress = propsRef.current.intro && !prefersReducedMotion ? 0 : 1;

    const pointerTarget = { x: 0.5, y: 0.5, inside: false };
    const pointerSmooth = { x: 0.5, y: 0.5, active: 0 };
    const pulses: PulseItem[] = [];

    const checkRectVisibility = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      return rect.width > 0 && rect.height > 0 && rect.bottom >= -120 && rect.top <= vh + 120;
    };

    const applyResize = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.max(1, Math.round(rect.width || container.clientWidth || window.innerWidth));
      const cssH = Math.max(1, Math.round(rect.height || container.clientHeight || 600));
      const isSmall = cssW < 768;
      const rawDpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1 : 1.5);
      const budget = isSmall ? PIXEL_BUDGET_MOBILE : PIXEL_BUDGET_DESKTOP;
      const pixelCount = cssW * cssH * rawDpr * rawDpr;
      const scale = pixelCount > budget ? Math.sqrt(budget / (cssW * cssH)) : rawDpr;
      const nextW = Math.max(1, Math.round(cssW * scale));
      const nextH = Math.max(1, Math.round(cssH * scale));

      if (nextW !== width || nextH !== height) {
        width = nextW;
        height = nextH;
        canvas.width = nextW;
        canvas.height = nextH;
        if (gl) {
          gl.viewport(0, 0, nextW, nextH);
        }
      }
    };

    const render2DFallback = (nowSec: number, aimX: number, aimY: number, sourceX: number, sourceY: number) => {
      if (!ctx2d || width <= 0 || height <= 0) return;
      const p = propsRef.current;
      const [r, g, b] = parseHexToRgb(p.raysColor);
      const rgbStr = `${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}`;

      ctx2d.clearRect(0, 0, width, height);
      ctx2d.save();
      ctx2d.globalCompositeOperation = 'screen';

      const sx = sourceX * width;
      const sy = sourceY * height;
      const baseAngle = Math.atan2(aimY * height, aimX * width);
      const spreadAngle = (0.22 + p.lightSpread * 0.85) * 0.5;
      const maxRadius = Math.hypot(width, height) * (0.45 + p.rayLength * 0.28);
      const introAlpha = p.intro ? Math.min(1, introProgress) : 1;

      const glowGrad = ctx2d.createRadialGradient(sx, sy, 0, sx, sy, maxRadius * 0.65);
      glowGrad.addColorStop(0, `rgba(255, 255, 255, ${0.42 * p.glow * p.intensity * introAlpha})`);
      glowGrad.addColorStop(0.28, `rgba(${rgbStr}, ${0.34 * p.glow * p.intensity * introAlpha})`);
      glowGrad.addColorStop(1, `rgba(${rgbStr}, 0)`);
      ctx2d.fillStyle = glowGrad;
      ctx2d.fillRect(0, 0, width, height);

      const rayCount = Math.max(8, Math.round(12 * p.rayDensity));
      for (let i = 0; i < rayCount; i++) {
        const frac = rayCount === 1 ? 0 : (i / (rayCount - 1)) * 2 - 1;
        const sway = prefersReducedMotion ? 0 : Math.sin(nowSec * 0.85 + i * 1.7) * 0.045;
        const rayAng = baseAngle + frac * spreadAngle + sway;
        const halfWidth = (spreadAngle / rayCount) * (1.25 - p.raySharpness * 0.55);

        const x1 = sx + Math.cos(rayAng - halfWidth) * maxRadius;
        const y1 = sy + Math.sin(rayAng - halfWidth) * maxRadius;
        const x2 = sx + Math.cos(rayAng + halfWidth) * maxRadius;
        const y2 = sy + Math.sin(rayAng + halfWidth) * maxRadius;

        const rayAlpha =
          (0.11 + 0.08 * Math.sin(nowSec * 1.2 + i * 2.3)) *
          (1 - Math.abs(frac) * 0.55) *
          p.intensity *
          p.opacity *
          introAlpha;

        const rayGrad = ctx2d.createLinearGradient(
          sx,
          sy,
          sx + Math.cos(rayAng) * maxRadius,
          sy + Math.sin(rayAng) * maxRadius
        );
        rayGrad.addColorStop(0, `rgba(${rgbStr}, ${Math.min(0.6, rayAlpha * 1.5)})`);
        rayGrad.addColorStop(0.5, `rgba(${rgbStr}, ${Math.min(0.35, rayAlpha)})`);
        rayGrad.addColorStop(1, `rgba(${rgbStr}, 0)`);

        ctx2d.beginPath();
        ctx2d.moveTo(sx, sy);
        ctx2d.lineTo(x1, y1);
        ctx2d.lineTo(x2, y2);
        ctx2d.closePath();
        ctx2d.fillStyle = rayGrad;
        ctx2d.fill();
      }

      ctx2d.restore();
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const p = propsRef.current;

      const motionScale = prefersReducedMotion ? 0.65 : 1;
      simTime += dt * p.raysSpeed * motionScale;
      if (introProgress < 1) {
        introProgress = Math.min(1, introProgress + dt * 0.9);
      }

      const ease = 1 - Math.exp(-dt * 8);
      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * ease;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * ease;
      pointerSmooth.active += ((pointerTarget.inside ? 1 : 0) - pointerSmooth.active) * ease;

      const origin = ORIGINS[p.raysOrigin] || ORIGINS['top-center'];
      let aimX = origin.dir[0];
      let aimY = origin.dir[1];

      const tiltRad = (p.tilt * Math.PI) / 180;
      if (Math.abs(tiltRad) > 0.0001) {
        const cosT = Math.cos(tiltRad);
        const sinT = Math.sin(tiltRad);
        const nx = aimX * cosT - aimY * sinT;
        const ny = aimX * sinT + aimY * cosT;
        aimX = nx;
        aimY = ny;
      }

      if (p.followMouse && p.mouseInfluence > 0) {
        const toPointerX = pointerSmooth.x - origin.anchor[0];
        const toPointerY = pointerSmooth.y - origin.anchor[1];
        const len = Math.hypot(toPointerX, toPointerY) || 1;
        const blend = Math.min(1, p.mouseInfluence * 3.2) * pointerSmooth.active;
        aimX = aimX * (1 - blend) + (toPointerX / len) * blend;
        aimY = aimY * (1 - blend) + (toPointerY / len) * blend;
      }

      if (gl && program && !gl.isContextLost()) {
        gl.useProgram(program);
        if (vao) gl.bindVertexArray(vao);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const [r, g, b] = parseHexToRgb(p.raysColor);
        gl.uniform2f(uniforms.uResolution, width, height);
        gl.uniform1f(uniforms.uTime, simTime);
        gl.uniform2f(uniforms.uSource, origin.anchor[0], origin.anchor[1]);
        gl.uniform2f(uniforms.uAim, aimX, aimY);
        gl.uniform1f(uniforms.uReach, 1.35);
        gl.uniform3f(uniforms.uColor, r, g, b);
        gl.uniform1f(uniforms.uSpread, p.lightSpread);
        gl.uniform1f(uniforms.uLength, p.rayLength);
        gl.uniform1f(uniforms.uFade, p.fadeDistance);
        gl.uniform1f(uniforms.uSaturation, p.saturation);
        gl.uniform1f(uniforms.uPulsating, p.pulsating ? 1 : 0);
        gl.uniform1f(uniforms.uNoise, p.noiseAmount);
        gl.uniform1f(uniforms.uDistortion, p.distortion);
        gl.uniform1f(uniforms.uDensity, p.rayDensity);
        gl.uniform1f(uniforms.uSharpness, p.raySharpness);
        gl.uniform1f(uniforms.uGlow, p.glow);
        gl.uniform1f(uniforms.uHaze, p.haze);
        gl.uniform1f(uniforms.uAtmosphere, p.atmosphere);
        gl.uniform1f(uniforms.uIntensity, p.intensity);
        gl.uniform4f(
          uniforms.uShadow,
          pointerSmooth.x,
          pointerSmooth.y,
          p.cursorShadow ? pointerSmooth.active : 0,
          0.055
        );
        gl.uniform2f(uniforms.uIntro, introProgress, p.intro ? 1 : 0);
        gl.uniform1f(uniforms.uLight, p.lightMode ? 1 : 0);
        gl.uniform1f(uniforms.uOpacity, p.opacity);

        for (let i = 0; i < MAX_PULSES; i++) {
          const item = pulses[i];
          if (item) {
            const age = (now - item.startedAt) / 1000;
            if (age <= 1.6) {
              gl.uniform4f(uniforms[`uPulses[${i}]`], item.x, item.y, age, item.strength);
            } else {
              gl.uniform4f(uniforms[`uPulses[${i}]`], 0, 0, -1, 0);
            }
          } else {
            gl.uniform4f(uniforms[`uPulses[${i}]`], 0, 0, -1, 0);
          }
        }

        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else {
        if (!ctx2d) {
          ctx2d = canvas.getContext('2d');
        }
        render2DFallback(simTime, aimX, aimY, origin.anchor[0], origin.anchor[1]);
      }
    };

    const tick = (now: number) => {
      visible = visible || checkRectVisibility();
      if (!visible) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!visible) {
        visible = checkRectVisibility();
      }
      if (!visible) return;
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    let cachedRect: DOMRect | null = null;
    let lastPulseAt = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!visible || e.pointerType === 'touch') return;
      const rect = cachedRect || (cachedRect = container.getBoundingClientRect());
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const inside = nx >= -0.08 && nx <= 1.08 && ny >= -0.08 && ny <= 1.08;
      pointerTarget.inside = inside;
      if (inside) {
        pointerTarget.x = Math.min(1, Math.max(0, nx));
        pointerTarget.y = Math.min(1, Math.max(0, ny));
      }
    };

    const pushPulseAt = (clientX: number, clientY: number) => {
      if (!visible || !propsRef.current.clickPulse) return;
      const now = performance.now();
      if (now - lastPulseAt < 65) return;
      const rect = cachedRect || (cachedRect = container.getBoundingClientRect());
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

      lastPulseAt = now;
      pulses.unshift({
        x: nx,
        y: ny,
        startedAt: now,
        strength: 0.9,
      });
      if (pulses.length > MAX_PULSES) {
        pulses.length = MAX_PULSES;
      }
      wake();
    };

    const handlePointerDown = (e: PointerEvent) => {
      pushPulseAt(e.clientX, e.clientY);
    };

    const handleTouchStart = (e: TouchEvent) => {
      const t = e.touches?.[0];
      if (t) pushPulseAt(t.clientX, t.clientY);
    };

    const handleScroll = () => {
      cachedRect = null;
      if (!rafId) wake();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      gl = null;
      program = null;
      ctx2d = canvas.getContext('2d');
      wake();
    };

    const resizeObserver = new ResizeObserver(() => {
      cachedRect = null;
      applyResize();
      wake();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = Boolean(entry?.isIntersecting) || checkRectVisibility();
        cachedRect = null;
        if (visible) {
          applyResize();
          wake();
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px' }
    );
    intersectionObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost);

    applyResize();
    visible = checkRectVisibility() || true;
    drawFrame(performance.now());
    wake();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('scroll', handleScroll);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      if (gl) {
        if (vao) gl.deleteVertexArray(vao);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className={`light-rays ${className}`.trim()}>
      <canvas ref={canvasRef} className="light-rays__canvas" aria-hidden="true" />
    </div>
  );
};

export default LightRays;
