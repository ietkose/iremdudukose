import { Component, type ReactNode, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../motion/scrollStore'
import { MANGA_PALETTE } from './comicMaterials'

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

/** Floating amber tungsten embers and surgical neon-green signal sparks that drift with scroll */
function GraphicAtmosphereParticles() {
  const amberRef = useRef<THREE.Points>(null)
  const neonRef = useRef<THREE.Points>(null)
  const shardGroupRef = useRef<THREE.Group>(null)

  const { amberGeo, neonGeo } = useMemo(() => {
    const buildPoints = (count: number, seedOffset: number) => {
      const positions = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const s = (i + 1 + seedOffset) * 9301 + 49297
        const r1 = (s % 233280) / 233280
        const r2 = ((s * 3) % 233280) / 233280
        const r3 = ((s * 7) % 233280) / 233280
        positions[i * 3] = (r1 - 0.5) * 14
        positions[i * 3 + 1] = (r2 - 0.5) * 8.5
        positions[i * 3 + 2] = (r3 - 0.5) * 5 - 0.8
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      return geo
    }
    return {
      amberGeo: buildPoints(75, 11),
      neonGeo: buildPoints(28, 73),
    }
  }, [])

  useEffect(() => {
    return () => {
      amberGeo.dispose()
      neonGeo.dispose()
    }
  }, [amberGeo, neonGeo])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = scrollStore.progress
    const px = scrollStore.pointerX
    const py = scrollStore.pointerY

    if (amberRef.current && !scrollStore.motionPaused) {
      amberRef.current.rotation.y += dt * 0.035
      amberRef.current.position.x = THREE.MathUtils.lerp(amberRef.current.position.x, px * 0.4, dt * 3)
      amberRef.current.position.y = THREE.MathUtils.lerp(
        amberRef.current.position.y,
        (p - 0.5) * 2.2 + py * 0.25,
        dt * 3
      )
    }

    if (neonRef.current && !scrollStore.motionPaused) {
      neonRef.current.rotation.y -= dt * 0.05
      neonRef.current.position.x = THREE.MathUtils.lerp(neonRef.current.position.x, -px * 0.55, dt * 3.5)
      neonRef.current.position.y = THREE.MathUtils.lerp(
        neonRef.current.position.y,
        Math.sin(state.clock.elapsedTime * 0.7) * 0.25 - (p - 0.5) * 1.4,
        dt * 3.5
      )
    }

    if (shardGroupRef.current && !scrollStore.motionPaused) {
      shardGroupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.22 + p * 4) * 0.14
      shardGroupRef.current.rotation.y = px * 0.22 + p * Math.PI * 1.4
      shardGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.14
    }
  })

  return (
    <>
      <points ref={amberRef} geometry={amberGeo}>
        <pointsMaterial
          size={0.055}
          color={MANGA_PALETTE.ochre}
          transparent
          opacity={0.72}
          sizeAttenuation
        />
      </points>

      <points ref={neonRef} geometry={neonGeo}>
        <pointsMaterial
          size={0.068}
          color={MANGA_PALETTE.neonGreen}
          transparent
          opacity={0.78}
          sizeAttenuation
        />
      </points>

      {/* Subtle cel-shaded graphic framing rings floating at the periphery */}
      <group ref={shardGroupRef}>
        <mesh position={[4.1, 1.8, -1.6]} rotation={[0.5, 0.4, 0.2]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshBasicMaterial color={MANGA_PALETTE.neonGreen} wireframe />
        </mesh>
        <mesh position={[-4.2, -1.5, -1.4]} rotation={[0.3, -0.5, 0.4]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshBasicMaterial color={MANGA_PALETTE.amber} wireframe />
        </mesh>
        <mesh position={[3.6, -2.0, -2.2]} rotation={[0.8, 0.2, 0]}>
          <torusGeometry args={[0.42, 0.018, 6, 24]} />
          <meshBasicMaterial color={MANGA_PALETTE.crimson} />
        </mesh>
      </group>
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
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 30 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault()
              onFallback()
            })
          }}
        >
          <GraphicAtmosphereParticles />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  )
}
