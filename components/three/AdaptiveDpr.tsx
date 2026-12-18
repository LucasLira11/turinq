"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

const WINDOW = 45; // quadros por medição
const SLOW_MS = 1000 / 45; // abaixo de ~45 fps a rolagem já parece travada
const STEP = 0.25;
const MIN_DPR = 0.75;

// Baixa a resolução do canvas enquanto o aparelho não aguenta o ritmo. Só desce (subir e descer
// em seguida faria a imagem piscar) e ignora o primeiro segundo, quando os shaders compilam.
export default function AdaptiveDpr() {
  const setDpr = useThree((s) => s.setDpr);
  const dpr = useThree((s) => s.viewport.dpr);
  const samples = useRef<number[]>([]);
  const warmup = useRef(60);

  useFrame((_, dt) => {
    if (warmup.current > 0) {
      warmup.current--;
      return;
    }
    // Aba em segundo plano ou pausa longa: não é lentidão de desenho.
    if (dt > 0.25) return;
    samples.current.push(dt * 1000);
    if (samples.current.length < WINDOW) return;
    const sorted = samples.current.sort((a, b) => a - b);
    const median = sorted[sorted.length >> 1];
    samples.current = [];
    if (median > SLOW_MS && dpr > MIN_DPR) setDpr(Math.max(MIN_DPR, dpr - STEP));
  });

  return null;
}
