// Mutable, React-render-free store read inside R3F useFrame and GSAP ScrollTrigger.
export const scrollStore = {
  progress: 0, // 0..1 normalized page scroll
  chapterFloat: 0, // 0..6 continuous chapter index
  activeChapter: 0,
  pointerX: 0, // -1..1
  pointerY: 0, // -1..1
  motionPaused: false,
}
