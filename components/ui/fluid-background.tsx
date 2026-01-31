"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const GradientMesh = () => {
    const mesh = useRef<THREE.Mesh>(null);
    const material = useRef<THREE.ShaderMaterial>(null);

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uColor1: { value: new THREE.Color("#1a0b2e") }, // Darker Royal Violet
            uColor2: { value: new THREE.Color("#05092b") }, // Darker Night Blue
            uColor3: { value: new THREE.Color("#008cba") }, // Darker Cyan for less glare
        }),
        []
    );

    useFrame((state) => {
        if (material.current) {
            material.current.uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <mesh ref={mesh} position={[0, 0, 0]} scale={[10, 10, 1]}>
            <planeGeometry args={[2, 2, 64, 64]} />
            <shaderMaterial
                ref={material}
                uniforms={uniforms}
                vertexShader={`
                    varying vec2 vUv;
                    uniform float uTime;

                    void main() {
                        vUv = uv;
                        vec3 pos = position;
                        // Gentle wave movement
                        pos.z += sin(pos.x * 2.0 + uTime * 0.5) * 0.1;
                        pos.z += cos(pos.y * 2.0 + uTime * 0.5) * 0.1;
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                    }
                `}
                fragmentShader={`
                    varying vec2 vUv;
                    uniform float uTime;
                    uniform vec3 uColor1;
                    uniform vec3 uColor2;
                    uniform vec3 uColor3;

                    // Simplex noise function (simplified)
                    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

                    float snoise(vec2 v) {
                        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
                        vec2 i  = floor(v + dot(v, C.yy) );
                        vec2 x0 = v -   i + dot(i, C.xx);
                        vec2 i1;
                        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                        vec4 x12 = x0.xyxy + C.xxzz;
                        x12.xy -= i1;
                        i = mod289(i);
                        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
                        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                        m = m*m ;
                        m = m*m ;
                        vec3 x = 2.0 * fract(p * C.www) - 1.0;
                        vec3 h = abs(x) - 0.5;
                        vec3 ox = floor(x + 0.5);
                        vec3 a0 = x - ox;
                        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
                        vec3 g;
                        g.x  = a0.x  * x0.x  + h.x  * x0.y;
                        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                        return 130.0 * dot(m, g);
                    }

                    void main() {
                        // Slow moving noise
                        float noise = snoise(vUv * 1.5 + uTime * 0.1); 
                        float noise2 = snoise(vUv * 2.0 - uTime * 0.15);

                        // Mix colors based on noise
                        vec3 color = mix(uColor1, uColor2, noise * 0.5 + 0.5);
                        color = mix(color, uColor3, noise2 * 0.5 + 0.5);

                        // Add subtle grain
                        float grain = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453);
                        color += grain * 0.01;

                        gl_FragColor = vec4(color, 1.0);
                    }
                `}
            />
        </mesh>
    );
};

export const FluidBackground = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <GradientMesh />
            </Canvas>
        </div>
    );
};
