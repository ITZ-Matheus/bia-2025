"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { FancyButton } from "@/components/FancyButton";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function Intro() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  const boxRef = useRef<HTMLDivElement | null>(null);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noArmed, setNoArmed] = useState(false);

  function go() {
    setLeaving(true);
    setTimeout(() => router.push("/memorias"), 320);
  }

  function moveNo(minDist = 90) {
    const box = boxRef.current;
    if (!box) return;

    const rect = box.getBoundingClientRect();

    const pad = 8;
    const btnW = 120;
    const btnH = 44;

    const maxX = Math.max(pad, rect.width - btnW - pad);
    const maxY = Math.max(pad, rect.height - btnH - pad);

    // Se a área for pequena demais, diminui a distância mínima
    const effectiveMinDist = Math.min(minDist, Math.max(20, Math.min(maxX, maxY)));

    let best = { x: pad, y: pad };
    let bestD = -1;

    // tenta algumas vezes achar um ponto "bem longe"
    for (let i = 0; i < 10; i++) {
      const x = pad + Math.random() * (maxX - pad);
      const y = pad + Math.random() * (maxY - pad);

      const candidate = {
        x: clamp(x, pad, maxX),
        y: clamp(y, pad, maxY),
      };

      const d = dist(candidate, noPos);

      if (d > bestD) {
        bestD = d;
        best = candidate;
      }

      if (d >= effectiveMinDist) {
        setNoPos(candidate);
        return;
      }
    }

    // fallback: pega o mais distante encontrado
    setNoPos(best);
  }

  function armAndMove() {
    if (!noArmed) {
      setNoArmed(true);
      requestAnimationFrame(() => moveNo(90));
      return;
    }
    moveNo(90);
  }

  return (
    <>
      <AnimatePresence>
        {leaving && (
          <motion.div
            className="fixed inset-0 z-[999] bg-neutral-950"
            style={{ background: "radial-gradient(1200px 600px at 30% 30%, rgba(255,255,255,0.06), transparent 60%), radial-gradient(900px 500px at 70% 40%, rgba(255,255,255,0.04), transparent 60%), rgba(0,0,0,0.96)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      <motion.div className="min-h-dvh flex items-center justify-center px-5 py-10"
        animate={leaving ? { opacity: 0, scale: 0.985, filter: "blur(10px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.32, ease: "easeInOut" }}
      >
        <div className="relative w-full max-w-[520px] rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_12px_50px_rgba(0,0,0,0.45)]">
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-300">
              Oi, Bianca
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">
              Fiz isso pra você 🤍
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-200">
              É uma lembrança do nosso 2025. Melhor ver no celular, mas fica bonito
              no PC também.
            </p>

            <div className="mt-6 flex items-center gap-3 min-h-[48px]">
              <FancyButton onClick={go} variant="primary">
                Ver agora
              </FancyButton>

              <div ref={boxRef} className="relative flex-1 h-12">
                <motion.button
                  type="button"
                  onMouseEnter={armAndMove}
                  onTouchStart={armAndMove}
                  onClick={armAndMove}
                  animate={noArmed ? { x: noPos.x, y: noPos.y } : { x: 0, y: 0 }}
                  transition={{ type: "spring", stiffness: 520, damping: 26 }}
                  className="absolute left-0 top-0 h-12 inline-flex items-center justify-center rounded-2xl px-5 text-sm border border-white/15 bg-white/5 text-white active:scale-[0.99] select-none"
                >
                  Não 
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}