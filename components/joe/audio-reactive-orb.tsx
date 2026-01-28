onwebkitanimationstart"use client"

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react"

export type OrbHandle = {
  setAudioLevel: (level: number) => void
  setEmotion: (emotion: "neutral" | "happy" | "curious" | "warm") => void
}

type Props = {
  size?: number
}

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
`

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform vec3 uColor;
uniform vec2 uResolution;
uniform float uAmplitude;
uniform float uSpeed;
varying vec2 vUv;

void main() {
  float mr = min(uResolution.x, uResolution.y);
  vec2 uv = (vUv * 2.0 - 1.0) * uResolution.xy / mr;
  
  float d = -uTime * 0.5 * uSpeed;
  float a = 0.0;
  
  // Layered iridescent effect
  for (float i = 0.0; i < 8.0; ++i) {
    a += cos(i - d - a * uv.x * uAmplitude);
    d += sin(uv.y * i + a);
  }
  
  vec3 col = vec3(
    cos(uv * vec2(d, a)) * 0.6 + 0.4,
    cos(a + d) * 0.5 + 0.5
  );
  
  col = cos(col * cos(vec3(d, a, 2.5)) * 0.5 + 0.5) * uColor;
  
  // Add glow
  float dist = length(uv);
  float glow = 1.0 - smoothstep(0.0, 0.8, dist);
  col += glow * uColor * 0.3 * uAmplitude;
  
  gl_FragColor = vec4(col, 1.0);
}
`

const emotionColors: Record<string, [number, number, number]> = {
  neutral: [0.7, 0.8, 1.0], // soft blue-white
  happy: [1.0, 0.85, 0.3], // warm gold
  curious: [0.3, 0.9, 0.8], // teal
  warm: [1.0, 0.6, 0.5], // coral
}

export const AudioReactiveOrb = forwardRef<OrbHandle, Props>(
  function AudioReactiveOrb({ size = 200 }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const glRef = useRef<WebGLRenderingContext | null>(null)
    const programRef = useRef<WebGLProgram | null>(null)
    const uniformsRef = useRef<Record<string, WebGLUniformLocation | null>>({})
    const audioLevelRef = useRef(0)
    const emotionRef = useRef<[number, number, number]>(emotionColors.neutral)
    const timeRef = useRef(0)
    const rafRef = useRef(0)

    useImperativeHandle(ref, () => ({
      setAudioLevel: (level: number) => {
        audioLevelRef.current = level
      },
      setEmotion: (emotion: string) => {
        emotionRef.current = emotionColors[emotion] || emotionColors.neutral
      },
    }))

    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const gl = canvas.getContext("webgl", { 
        alpha: true, 
        antialias: true 
      })
      if (!gl) return
      glRef.current = gl

      // Compile shaders
      const vs = gl.createShader(gl.VERTEX_SHADER)!
      gl.shaderSource(vs, vertexShader)
      gl.compileShader(vs)

      const fs = gl.createShader(gl.FRAGMENT_SHADER)!
      gl.shaderSource(fs, fragmentShader)
      gl.compileShader(fs)

      // Create program
      const program = gl.createProgram()!
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      programRef.current = program
      gl.useProgram(program)

      // Setup geometry (full-screen triangle)
      const positions = new Float32Array([-1, -1, 3, -1, -1, 3])
      const uvs = new Float32Array([0, 0, 2, 0, 0, 2])

      const posBuffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW)
      const posLoc = gl.getAttribLocation(program, "position")
      gl.enableVertexAttribArray(posLoc)
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

      const uvBuffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW)
      const uvLoc = gl.getAttribLocation(program, "uv")
      gl.enableVertexAttribArray(uvLoc)
      gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0)

      // Get uniform locations
      uniformsRef.current = {
        uTime: gl.getUniformLocation(program, "uTime"),
        uColor: gl.getUniformLocation(program, "uColor"),
        uResolution: gl.getUniformLocation(program, "uResolution"),
        uAmplitude: gl.getUniformLocation(program, "uAmplitude"),
        uSpeed: gl.getUniformLocation(program, "uSpeed"),
      }

      // Set initial resolution
      canvas.width = size
      canvas.height = size
      gl.viewport(0, 0, size, size)
      gl.uniform2f(uniformsRef.current.uResolution, size, size)

      // Animation loop
      const animate = () => {
        const level = audioLevelRef.current
        timeRef.current += 0.016

        // Smooth transitions
        const amplitude = 1.0 + level * 2.5
        const speed = 0.5 + level * 0.8

        gl.uniform1f(uniformsRef.current.uTime, timeRef.current)
        gl.uniform3fv(uniformsRef.current.uColor, emotionRef.current)
        gl.uniform1f(uniformsRef.current.uAmplitude, amplitude)
        gl.uniform1f(uniformsRef.current.uSpeed, speed)

        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.drawArrays(gl.TRIANGLES, 0, 3)

        rafRef.current = requestAnimationFrame(animate)
      }

      animate()

      return () => {
        cancelAnimationFrame(rafRef.current)
        gl.getExtension("WEBGL_lose_context")?.loseContext()
      }
    }, [size])

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 rounded-full"
          style={{
            filter: "blur(1px)",
            mixBlendMode: "screen",
          }}
        />
      </div>
    )
  }
)
