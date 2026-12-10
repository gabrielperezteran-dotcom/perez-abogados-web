// Poses de cámara de THE STRUCTURE (compartidas por la Home y las páginas de área)
export type Cam = { p: [number, number]; zc: number; rot: number; tilt: number; s: number };
export const OVER: Cam = { p: [300, 300], zc: 40, rot: -38, tilt: 58, s: 1 };
export const CAMS: Record<string, Cam> = {
  penal: { p: [128, 128], zc: 140, rot: -24, tilt: 50, s: 1.7 },
  constitucional: { p: [300, 300], zc: 0, rot: -30, tilt: 64, s: 1.12 },
  administrativo: { p: [425, 127], zc: 100, rot: -54, tilt: 52, s: 1.65 },
  civil: { p: [190, 395], zc: 50, rot: -30, tilt: 54, s: 1.9 },
  corporativo: { p: [412, 412], zc: 45, rot: -46, tilt: 54, s: 2 },
};
