"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <header className="px-5 pt-10 pb-6 max-w-[560px] sm:max-w-[640px] md:max-w-[760px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_50px_rgba(0,0,0,0.45)]"
      >
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/70">
          2025 • um pedaço bonito
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Bianca</h1>

        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Uma lembrança feita com carinho — pensada pra abrir no celular.
        </p>

        <div className="mt-5 flex gap-2">
          <a
            href="#carta"
            className="inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm bg-white text-black font-medium active:scale-[0.99]"
          >
            Ler a carta
          </a>
          <a
            href="#momentos"
            className="inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm border border-white/15 bg-white/5 text-white active:scale-[0.99]"
          >
            Ver momentos
          </a>
        </div>
      </motion.div>
    </header>
  );
}
