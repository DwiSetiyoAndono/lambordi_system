"use client"

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface MoltenCoreShaderProps {
  className?: string;
}

const MoltenCoreShader = ({ className }: MoltenCoreShaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const clock = new THREE.Clock();

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    const vertexShader = `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      uniform vec2 iResolution;
      uniform float iTime;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
      }

      float noise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = random(i);
        float b = random(i + vec2(1.0, 0.0));
        float c = random(i + vec2(0.0, 1.0));
        float d = random(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.y * u.x;
      }

      float fbm(vec2 st) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int i = 0; i < 6; i++) {
          value += amplitude * noise(st);
          st *= 2.0;
          amplitude *= 0.5;
        }
        return value;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / iResolution.xy;
        uv.x *= iResolution.x / iResolution.y;

        float t = iTime * 0.8;
        vec2 motion = vec2(t * 0.8, t * 0.4);
        vec2 q = uv * 2.5;

        float n1 = fbm(q + motion);
        float n2 = fbm(q * 1.5 - motion * 1.2);
        float n3 = fbm(q * 0.8 + vec2(t * 0.3, -t * 0.5));
        float combined_noise = n1 + n2 * 0.5 + n3 * 0.3;

        // Blue color palette for Lambordi branding with dynamic brightness
        float pulse = sin(iTime * 2.0) * 0.1 + 0.9;
        vec3 color1 = vec3(0.0, 0.08, 0.25);
        vec3 color2 = vec3(0.0, 0.25, 0.7);
        vec3 color3 = vec3(0.0, 0.45, 0.95);
        vec3 color4 = vec3(0.35, 0.65, 1.0);

        vec3 lava = mix(color1, color2, smoothstep(0.25, 0.4, combined_noise));
        lava = mix(lava, color3, smoothstep(0.45, 0.55, combined_noise));
        lava = mix(lava, color4, smoothstep(0.6, 0.7, combined_noise));

        // Add subtle glow/bright spots
        float glow = pow(combined_noise, 3.0) * 0.5;
        lava += vec3(glow * 0.2, glow * 0.4, glow);

        float vignette = 1.0 - length(uv - 0.5) * 0.4;
        lava *= vignette * pulse;

        gl_FragColor = vec4(lava, 1.0);
      }
    `;

    const uniforms = {
      iTime: { value: 0 },
      iResolution: { value: new THREE.Vector2() },
    };

    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onResize = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      renderer.setSize(clientWidth, clientHeight);
      uniforms.iResolution.value.set(clientWidth, clientHeight);
    };
    onResize();
    window.addEventListener('resize', onResize);

    let animationId: number;
    const animate = () => {
      uniforms.iTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      aria-label="Molten Core animated background"
    />
  );
};

export default MoltenCoreShader;
