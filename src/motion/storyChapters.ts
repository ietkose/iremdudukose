export type ChapterId =
  | 'cover'
  | 'siberay'
  | 'minisoc'
  | 'kvkk'
  | 'cnc'
  | 'semaphore'
  | 'epilogue'

export interface ChapterSceneKeyframe {
  id: ChapterId
  cameraPos: [number, number, number]
  cameraLookAt: [number, number, number]
  propPos: [number, number, number]
  propRot: [number, number, number]
  accentHex: string
  spotColor: string
  fogColor: string
}

export const CHAPTER_KEYFRAMES: ChapterSceneKeyframe[] = [
  {
    id: 'cover',
    cameraPos: [0, 0.35, 6.2],
    cameraLookAt: [0.4, 0, 0],
    propPos: [2.15, -0.1, 0],
    propRot: [0.18, -0.55, 0.08],
    accentHex: '#d9822b',
    spotColor: '#e3a857',
    fogColor: '#111014',
  },
  {
    id: 'siberay',
    cameraPos: [-0.8, 0.2, 5.8],
    cameraLookAt: [-0.2, 0.1, 0],
    propPos: [-2.2, 0.15, 0.2],
    propRot: [0.12, 0.65, -0.06],
    accentHex: '#9e2f34',
    spotColor: '#d9822b',
    fogColor: '#181417',
  },
  {
    id: 'minisoc',
    cameraPos: [0.7, 0.5, 5.6],
    cameraLookAt: [0.2, 0, 0],
    propPos: [2.3, 0.15, -0.1],
    propRot: [0.28, -0.45, 0.04],
    accentHex: '#2f5c66',
    spotColor: '#6ca1ad',
    fogColor: '#11171a',
  },
  {
    id: 'kvkk',
    cameraPos: [-0.6, 0.1, 5.5],
    cameraLookAt: [-0.25, 0, 0],
    propPos: [-2.35, -0.05, 0.1],
    propRot: [0.2, 0.5, -0.1],
    accentHex: '#9e2f34',
    spotColor: '#f0e6d2',
    fogColor: '#151215',
  },
  {
    id: 'cnc',
    cameraPos: [0.9, 0.25, 5.9],
    cameraLookAt: [0.15, 0, 0],
    propPos: [2.25, -0.1, 0.1],
    propRot: [0.32, -0.8, 0.14],
    accentHex: '#d9822b',
    spotColor: '#e3a857',
    fogColor: '#141718',
  },
  {
    id: 'semaphore',
    cameraPos: [-0.4, 0.35, 5.7],
    cameraLookAt: [-0.1, 0.05, 0],
    propPos: [-2.25, 0.05, 0],
    propRot: [0.24, 0.72, -0.04],
    accentHex: '#e3a857',
    spotColor: '#e3a857',
    fogColor: '#161412',
  },
  {
    id: 'epilogue',
    cameraPos: [0, 0.15, 6.4],
    cameraLookAt: [0, 0, 0],
    propPos: [0, 0.35, -0.8],
    propRot: [0.1, 0.2, 0],
    accentHex: '#d9822b',
    spotColor: '#d9822b',
    fogColor: '#111014',
  },
]
