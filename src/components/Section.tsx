"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Props = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  id?: string;
  wide?: boolean; // wider container for media-heavy sections
};

export function Section({ title, subtitle, children, id, wide }: Props) {
  const container =
    wide
      ? "px-5 py-10 max-w-[560px] sm:max-w-[640px] md:max-w-[840px] mx-auto"
      : "px-5 py-10 max-w-[560px] sm:max-w-[640px] md:max-w-[760px] mx-auto";

  // ✅ failsafe: se por algum motivo o viewport não disparar, ainda fica visível
  const [entered, setEntered] = useState(false);

  return (
    <section id={id} className={container}>
      <motion.div
        // ✅ Base SEMPRE visível
        style={{ opacity: 1, filter: "none" }}
        // ✅ Animação suave (mas nunca começa escondido)
        initial={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        // ✅ “Destrava” se entrou no viewport
        onViewportEnter={() => setEntered(true)}
        // ✅ Se por algum bug ele não marcar inView, ainda assim fica 100% visível
        animate={entered ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 1, y: 0, filter: "blur(0px)" }}
      >
        {title ? (
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        ) : null}

        {subtitle ? (
          <p className="mt-2 text-sm text-white/70 leading-relaxed">{subtitle}</p>
        ) : null}

        <div className="mt-6">{children}</div>
      </motion.div>
    </section>
  );
}