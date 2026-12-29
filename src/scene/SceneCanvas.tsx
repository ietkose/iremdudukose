import { Component, type ReactNode, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../motion/scrollStore'
import { getSoftGlowTexture, MANGA_PALETTE } from './comicMaterials'

interface ErrorBoundaryState {
  hasError: boolean
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

/** Studio-lit rendered 3D floating sculptural relics (glossy navy metal, crimson glass, neon-green core) */
function RenderedComicRelics() {
  const heroRelicRef = useRef<THREE.Group>(null)
  const ringOuterRef = useRef<THREE.Mesh>(null)
  const ringInnerRef = useRef<THREE.Mesh>(null)
  const crystalRef = useRef<THREE.Mesh>(null)
  const capsuleRef = useRef<THREE.Mesh>(null)
  const knotRef = useRef<THREE.Mesh>(null)

  const cobaltPointsRef = useRef<THREE.Points>(null)
  const neonPointsRef = useRef<THREE.Points>(null)

  const glowMap = useMemo(() => getSoftGlowTexture(), [])

  const { cobaltGeo, neonGeo } = useMemo(() => {
    const buildPoints = (count: number, seedOffset: number) => {
      const positions = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const s = (i + 1 + seedOffset) * 9301 + 49297
        const r1 = (s % 233280) / 233280
        const r2 = ((s * 3) % 233280) / 233280
        const r3 = ((s * 7) % 233280) / 233280
        positions[i * 3] = (r1 - 0.5) * 14
        positions[i * 3 + 1] = (r2 - 0.5) * 8.5
        positions[i * 3 + 2] = (r3 - 0.5) * 5 - 1.2
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      return geo
    }
    return {
      cobaltGeo: buildPoints(65, 19),
      neonGeo: buildPoints(26, 83),
    }
  }, [])

  useEffect(() => {
    return () => {
      cobaltGeo.dispose()
      neonGeo.dispose()
    }
  }, [cobaltGeo, neonGeo])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const p = scrollStore.progress
    const px = scrollStore.pointerX
    const py = scrollStore.pointerY

    if (scrollStore.motionPaused) return

    // Primary rendered orbital sculpture (glides from right -> left -> right as you scroll)
    if (heroRelicRef.current) {
      const targetX = Math.cos(p * Math.PI * 2.2) * 3.35 + px * 0.45
      const targetY = Math.sin(p * Math.PI * 2.5) * 0.9 + Math.sin(t * 0.9) * 0.15 + py * 0.3
      heroRelicRef.current.position.x = THREE.MathUtils.lerp(heroRelicRef.current.position.x, targetX, 1 - Math.exp(-dt * 3.2))
      heroRelicRef.current.position.y = THREE.MathUtils.lerp(heroRelicRef.current.position.y, targetY, 1 - Math.exp(-dt * 3.2))
      heroRelicRef.current.rotation.y += dt * 0.38
      heroRelicRef.current.rotation.x = THREE.MathUtils.lerp(heroRelicRef.current.rotation.x, 0.35 + py * 0.3, dt * 3)
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.x = t * 0.42
      ringOuterRef.current.rotation.z = t * 0.25
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.y = -t * 0.65
      ringInnerRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.6) * 0.2
    }

    // Secondary faceted navy-cobalt crystal on opposite edge
    if (crystalRef.current) {
      crystalRef.current.position.x = THREE.MathUtils.lerp(
        crystalRef.current.position.x,
        -Math.cos(p * Math.PI * 2.2) * 3.7 - px * 0.35,
        1 - Math.exp(-dt * 2.6)
      )
      crystalRef.current.position.y = -1.55 + Math.cos(t * 0.8 + 1.2) * 0.22 + py * 0.2
      crystalRef.current.rotation.y -= dt * 0.5
      crystalRef.current.rotation.z += dt * 0.22
    }

    // Polished metallic capsule floating in upper depth
    if (capsuleRef.current) {
      capsuleRef.current.rotation.x = t * 0.35 + p * 3
      capsuleRef.current.rotation.z = 0.6 + Math.sin(t * 0.7) * 0.25
      capsuleRef.current.position.y = 2.05 + Math.sin(t * 1.1) * 0.14
    }

    // Sculpted chrome-crimson torus knot in deep background
    if (knotRef.current) {
      knotRef.current.rotation.y = t * 0.28 + p * 4
      knotRef.current.rotation.x = t * 0.18
      knotRef.current.position.x = Math.sin(p * Math.PI * 3) * 2.6
    }

    // Soft circular bokeh/spark drifts
    if (cobaltPointsRef.current) {
      cobaltPointsRef.current.rotation.y += dt * 0.025
      cobaltPointsRef.current.position.y = THREE.MathUtils.lerp(
        cobaltPointsRef.current.position.y,
        (p - 0.5) * 2.0 + py * 0.2,
        dt * 3
      )
    }
    if (neonPointsRef.current) {
      neonPointsRef.current.rotation.y -= dt * 0.04
      neonPointsRef.current.position.x = THREE.MathUtils.lerp(
        neonPointsRef.current.position.x,
        -px * 0.5,
        dt * 3
      )
    }
  })

  return (
    <>
      {/* Studio 3-point lighting for genuine rendered shading, specular highlights, and colored rim reflections */}
      <ambientLight intensity={0.45} color="#b8d0ff" />
      <directionalLight position={[5, 6, 5]} intensity={2.6} color="#eceff4" />
      <pointLight position={[-5, 2, 4]} intensity={22} distance={16} color={MANGA_PALETTE.cobaltGlow} />
      <pointLight position={[4, -3, 3]} intensity={18} distance={14} color={MANGA_PALETTE.crimsonGlow} />
      <pointLight position={[0, 1, 2]} intensity={9} distance={10} color={MANGA_PALETTE.neonGreen} />

      {/* 1. Rendered Orbital Signal Core (Glossy Navy Shell + Metallic Rings + Neon Heart) */}
      <group ref={heroRelicRef} position={[3.35, 0.2, -0.4]}>
        <mesh>
          <icosahedronGeometry args={[0.38, 1]} />
          <meshPhysicalMaterial
            color={MANGA_PALETTE.navyMid}
            metalness={0.75}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive={MANGA_PALETTE.neonGreen}
            emissiveIntensity={0.28}
          />
        </mesh>

        <mesh ref={ringOuterRef}>
          <torusGeometry args={[0.72, 0.045, 24, 64]} />
          <meshPhysicalMaterial
            color={MANGA_PALETTE.cobalt}
            metalness={0.88}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>

        <mesh ref={ringInnerRef}>
          <torusGeometry args={[0.55, 0.032, 20, 48]} />
          <meshPhysicalMaterial
            color={MANGA_PALETTE.crimson}
            metalness={0.65}
            roughness={0.22}
            clearcoat={0.9}
            emissive={MANGA_PALETTE.crimson}
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>

      {/* 2. Faceted Glossy Dodecahedron Crystal */}
      <mesh ref={crystalRef} position={[1.9, -1.75, -0.9]}>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color={MANGA_PALETTE.cobalt}
          metalness={0.55}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          flatShading
        />
      </mesh>

      {/* 3. Polished Metallic Capsule Pill */}
      <mesh ref={capsuleRef} position={[1.45, 2.0, -1.4]}>
        <capsuleGeometry args={[0.15, 0.38, 12, 24]} />
        <meshPhysicalMaterial
          color={MANGA_PALETTE.paper}
          metalness={0.92}
          roughness={0.14}
          clearcoat={1}
        />
      </mesh>

      {/* 4. Sculpted Deep-Space Torus Knot */}
      <mesh ref={knotRef} position={[1.4, -2.1, -2.4]} scale={0.55}>
        <torusKnotGeometry args={[0.58, 0.16, 96, 20]} />
        <meshPhysicalMaterial
          color={MANGA_PALETTE.navyMid}
          metalness={0.85}
          roughness={0.2}
          clearcoat={1}
          emissive={MANGA_PALETTE.cobalt}
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Soft Circular Radial Glow Sparks (Zero Square Pixels) */}
      <points ref={cobaltPointsRef} geometry={cobaltGeo}>
        <pointsMaterial
          map={glowMap}
          size={0.18}
          color={MANGA_PALETTE.cobaltGlow}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <points ref={neonPointsRef} geometry={neonGeo}>
        <pointsMaterial
          map={glowMap}
          size={0.22}
          color={MANGA_PALETTE.neonGreen}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  )
}

export function SceneCanvas({ onFallback }: { onFallback: () => void }) {
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      scrollStore.pointerX = (e.clientX / window.innerWidth) * 2 - 1
      scrollStore.pointerY = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <SceneErrorBoundary onError={onFallback}>
      <div className="scene-layer" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 30 }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault()
              onFallback()
            })
          }}
        >
          <RenderedComicRelics />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  )
}
