// Nível de qualidade do 3D, escolhido pela tela e pelo aparelho.

export type Quality = "high" | "low" | "static";
export type QualityEnv = { webgl: boolean; forceStatic: boolean; width: number; cores?: number; memory?: number };

export const QUALITY_SETTINGS: Record<
  "high" | "low",
  { dpr: [number, number]; dust: number; landStride: number; terrainSegments: number }
> = {
  // No desktop 1,5x já é nítido; 2x numa tela grande quase dobra o trabalho da GPU por quadro.
  high: { dpr: [1, 1.5], dust: 600, landStride: 1, terrainSegments: 256 },
  // Celulares têm tela 2–3x: desenhar em 1x deixa o 3D pixelado. 2x é o teto nos dois níveis.
  low: { dpr: [1, 2], dust: 300, landStride: 2, terrainSegments: 128 },
};

export function pickQuality(env: QualityEnv): Quality {
  if (!env.webgl || env.forceStatic) return "static";
  if (env.width < 768) return "low";
  if (env.cores !== undefined && env.cores <= 4) return "low";
  if (env.memory !== undefined && env.memory <= 4) return "low";
  return "high";
}

// Só no cliente. `?nowebgl` força o poster estático.
export function detectQualityEnv(search: string): QualityEnv {
  const canvas = document.createElement("canvas");
  const webgl = !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  const nav = navigator as Navigator & { deviceMemory?: number };
  return {
    webgl,
    forceStatic: new URLSearchParams(search).has("nowebgl"),
    width: window.innerWidth,
    cores: nav.hardwareConcurrency,
    memory: nav.deviceMemory,
  };
}
