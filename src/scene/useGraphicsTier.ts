import { useEffect, useState } from 'react'

export type GraphicsTier = 'full' | 'static'

function detectInitialTier(): GraphicsTier {
  if (typeof window === 'undefined') return 'static'

  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return 'static'
  }

  // Respect very constrained devices (low memory / save-data)
  const nav = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }
  if (nav.connection?.saveData) return 'static'
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return 'static'

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' })
    if (!gl) return 'static'

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
    if (debugInfo) {
      const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) {
        return 'static'
      }
    }

    const loseExt = gl.getExtension('WEBGL_lose_context')
    loseExt?.loseContext()
    return 'full'
  } catch {
    return 'static'
  }
}

export function useGraphicsTier() {
  const [tier, setTier] = useState<GraphicsTier>(() => detectInitialTier())
  const [manualOverride, setManualOverride] = useState<GraphicsTier | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setTier('static')
      } else {
        setTier(detectInitialTier())
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const activeTier: GraphicsTier = manualOverride ?? tier

  const forceStatic = () => setManualOverride('static')
  const toggleTier = () =>
    setManualOverride((prev) => {
      const current = prev ?? tier
      return current === 'full' ? 'static' : 'full'
    })

  return {
    activeTier,
    autoTier: tier,
    isStatic: activeTier === 'static',
    forceStatic,
    toggleTier,
  }
}
