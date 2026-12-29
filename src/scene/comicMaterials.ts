import * as THREE from 'three'

export const MANGA_PALETTE = {
  ink: '#080a10',
  navyDeep: '#091326',
  navyMid: '#102447',
  cobalt: '#2563eb',
  cobaltGlow: '#60a5fa',
  paper: '#eceff4',
  paperMuted: '#cbd5e1',
  crimson: '#94262e',
  crimsonGlow: '#e11d48',
  neonGreen: '#39ff88',
}

let cachedGlowTexture: THREE.CanvasTexture | null = null

/** Soft radial circular bokeh/spark sprite so Three.js points NEVER render as raw square boxes */
export function getSoftGlowTexture(): THREE.CanvasTexture {
  if (cachedGlowTexture) return cachedGlowTexture
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.72)')
    grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.16)')
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  cachedGlowTexture = tex
  return tex
}

export function disposeSharedComicAssets() {
  if (cachedGlowTexture) {
    cachedGlowTexture.dispose()
    cachedGlowTexture = null
  }
}
