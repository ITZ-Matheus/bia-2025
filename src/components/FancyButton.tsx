"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Props =
  | ({
      href: string;
      children: React.ReactNode;
      variant?: "primary" | "ghost";
      className?: string;
    } & React.ComponentProps<typeof Link>)
  | ({
      onClick: () => void;
      children: React.ReactNode;
      variant?: "primary" | "ghost";
      className?: string;
    } & React.ButtonHTMLAttributes<HTMLButtonElement>);

export function FancyButton(props: any) {
  const variant: "primary" | "ghost" = props.variant ?? "primary";
  const base =
     "relative overflow-hidden rounded-2xl h-12 px-5 inline-flex items-center justify-center text-sm font-medium select-none";
  const styles =
    variant === "primary"
      ? "bg-white text-black"
      : "border border-white/15 bg-white/5 text-white";

  const Comp = props.href ? Link : "button";

  return (
    <motion.div
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={cn("inline-block", props.className)}
    >
      <Comp
        {...props}
        className={cn(
          base,
          styles,
          "shadow-[0_12px_40px_rgba(0,0,0,0.35)]",
          "active:shadow-[0_8px_25px_rgba(0,0,0,0.35)]",
          "focus:outline-none focus:ring-2 focus:ring-white/30"
        )}
      >
        {/* brilho suave passando */}
        <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
          <span className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-md" />
        </span>

        {/* glow leve */}
        <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
          <span className="absolute inset-0 bg-white/10" />
        </span>

        <span className="relative z-10">{props.children}</span>
      </Comp>
    </motion.div>
  );
}