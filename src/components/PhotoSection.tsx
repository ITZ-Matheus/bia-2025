"use client";

import { motion } from "framer-motion";

export type PhotoItem = {
  id: string;
  src: string;
  caption?: string;
  date?: string; // YYYY-MM-DD or free text
};

function formatDateLabel(date?: string) {
  if (!date) return "";
  return date;
}

export function PhotoSection({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: PhotoItem[];
}) {
  const sorted = [...items].sort((a, b) => {
    // If both look like YYYY-MM-DD, sort ascending.
    const da = a.date ?? "";
    const db = b.date ?? "";
    const iso = /^\d{4}-\d{2}-\d{2}$/;
    if (iso.test(da) && iso.test(db)) return da.localeCompare(db);
    return 0; // keep order otherwise
  });

  return (
    <section className="px-5 py-10 max-w-[720px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
            {subtitle}
          </p>
        )}

        <div className="mt-6 grid gap-5">
          {sorted.map((it, idx) => (
            <motion.figure
              key={it.id ?? `${it.src}-${idx}`}
              className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
              initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="w-full overflow-hidden rounded-3xl bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.src}
                  alt={it.caption ?? `Foto ${idx + 1}`}
                  className="block w-full h-auto object-cover"
                  loading="lazy"
                  style={{ aspectRatio: "4 / 5" }}
                />
              </div>
              <figcaption className="p-4">
                {it.date && (
                  <p className="text-xs uppercase tracking-[0.18em] text-neutral-400">
                    {formatDateLabel(it.date)}
                  </p>
                )}
                {it.caption && (
                  <p className="mt-2 text-sm text-neutral-100/90 leading-relaxed">
                    {it.caption}
                  </p>
                )}
                {!it.caption && (
                  <p className="mt-2 text-sm text-neutral-400">
                    (adicione um texto para essa foto no <code className="text-neutral-200">data.ts</code>)
                  </p>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
