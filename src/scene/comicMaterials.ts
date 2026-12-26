import * as THREE from 'three'

export const MANGA_PALETTE = {
  ink: '#0e0d12',
  charcoal: '#19171e',
  paper: '#f0e6d2',
  parchment: '#e3d4b8',
  amber: '#d9822b',
  ochre: '#e5a952',
  crimson: '#94262e',
  deepBlue: '#152842',
  cobalt: '#234a7a',
  neonGreen: '#39ff88',
  teal: '#1d4454',
  tealLight: '#5a8e99',
  steel: '#4b5563',
}

let cachedGradientMap: THREE.DataTexture | null = null

export function getToonGradientMap(): THREE.DataTexture {
  if (cachedGradientMap) return cachedGradientMap
  const data = new Uint8Array([
    70, 70, 70, 255,
    175, 175, 175, 255,
    255, 255, 255, 255,
  ])
  const texture = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat)
  texture.minFilter = THREE.NearestFilter
  texture.magFilter = THREE.NearestFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  cachedGradientMap = texture
  return texture
}

export function disposeSharedComicAssets() {
  if (cachedGradientMap) {
    cachedGradientMap.dispose()
    cachedGradientMap = null
  }
}
