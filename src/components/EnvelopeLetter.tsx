"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function splitParagraphs(text: string) {
  return text
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);
}

export function EnvelopeLetter({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const paragraphs = useMemo(() => splitParagraphs(text), [text]);

  return (
    <div className="px-5 py-10 max-w-[720px] mx-auto">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
        <p className="text-xs uppercase tracking-[0.22em] text-neutral-300">
          Carta
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">
          Ler a carta
        </h2>
        <p className="mt-2 text-sm text-neutral-200 leading-relaxed">
          (fica dentro de um envelope — do jeitinho certo)
        </p>

        <div className="mt-6 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative w-full max-w-[420px] rounded-3xl border border-white/12 bg-black/30 p-5 overflow-hidden active:scale-[0.99]"
          >
            {/* envelope body */}
            <div className="relative h-[170px]">
              <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5" />
              {/* flap */}
              <motion.div
                className="absolute left-4 right-4 top-3 h-[85px] origin-top rounded-xl border border-white/10 bg-white/10"
                initial={false}
                animate={{ rotateX: 0 }}
                style={{ transformStyle: "preserve-3d" }}
              />
              {/* letter peek */}
              <div className="absolute left-7 right-7 bottom-5 h-[110px] rounded-xl border border-white/10 bg-white/8">
                <div className="p-4">
                  <div className="h-2 w-24 rounded bg-white/20" />
                  <div className="mt-3 h-2 w-40 rounded bg-white/15" />
                  <div className="mt-2 h-2 w-32 rounded bg-white/10" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 px-3 pb-3">
                <div className="rounded-2xl bg-white text-black text-sm font-medium py-2 text-center">
                  Abrir envelope
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md px-5 py-8 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="max-w-[720px] mx-auto">
              <motion.div
                className="rounded-3xl border border-white/10 bg-neutral-950/70 shadow-[0_18px_70px_rgba(0,0,0,0.6)] overflow-hidden"
                initial={{ y: 18, scale: 0.98, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: 14, scale: 0.98, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {/* animated envelope top */}
                <div className="relative px-6 pt-6 pb-4 border-b border-white/10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">
                        Carta
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">
                        Pra você ler com calma 🤍
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-4 py-2 text-sm border border-white/15 bg-white/5 text-white active:scale-[0.99]"
                    >
                      Fechar
                    </button>
                  </div>

                  <div className="mt-5 relative h-[120px]">
                    <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5" />
                    <motion.div
                      className="absolute left-4 right-4 top-2 h-[70px] origin-top rounded-xl border border-white/10 bg-white/10"
                      initial={{ rotateX: 0 }}
                      animate={{ rotateX: 65 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      style={{ transformStyle: "preserve-3d" }}
                    />
                    <motion.div
                      className="absolute left-6 right-6 bottom-2 h-[92px] rounded-xl border border-white/10 bg-white/8"
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    />
                  </div>
                </div>

                {/* letter content */}
                <div className="px-6 py-6">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 leading-relaxed">
                    {paragraphs.map((p, i) => (
                      <motion.p
                        key={i}
                        className="text-sm text-neutral-100/90 mb-4 last:mb-0"
                        initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.5,
                          ease: "easeOut",
                          delay: 0.05 * i,
                        }}
                      >
                        {p}
                      </motion.p>
                    ))}
                  </div>
                </div>
              </motion.div>

              <div className="h-8" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
