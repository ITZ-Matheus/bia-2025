"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type Item = {
  src: string;
  caption?: string;
  date?: string; // accepts "YYYY-MM-DD" or "DD/MM/YYYY"
};

type Props = {
  items: Item[];
  title?: string;
  subtitle?: string;
};

function parseDateLoose(input?: string): Date | null {
  if (!input) return null;
  const s = input.trim();
  if (!s) return null;

  const br = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/;

  let m = s.match(br);
  if (m) {
    const dd = Number(m[1]);
    const mm = Number(m[2]);
    const yy = Number(m[3]);
    const d = new Date(Date.UTC(yy, mm - 1, dd));
    return Number.isFinite(d.getTime()) ? d : null;
  }

  m = s.match(iso);
  if (m) {
    const yy = Number(m[1]);
    const mm = Number(m[2]);
    const dd = Number(m[3]);
    const d = new Date(Date.UTC(yy, mm - 1, dd));
    return Number.isFinite(d.getTime()) ? d : null;
  }

  const t = Date.parse(s);
  if (!Number.isFinite(t)) return null;
  return new Date(t);
}

function normalizeDateKey(input?: string): string {
  const d = parseDateLoose(input);
  if (!d) return "";
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function formatDisplayDate(input?: string): string {
  const d = parseDateLoose(input);
  if (!d) return input?.trim() ?? "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

function Carousel({ slides }: { slides: Item[] }) {
  const [index, setIndex] = useState(0);

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }
  function next() {
    setIndex((i) => Math.min(slides.length - 1, i + 1));
  }

  const it = slides[index];

  return (
    <div className="w-full">
      <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10">
        <div className="bg-black/25 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            key={`${it.src}__${index}`}
            src={it.src}
            alt={it.caption ?? `Foto ${index + 1}`}
            className="block w-full h-auto object-contain"
            loading="lazy"
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>

        {(it.caption || it.date) && (
          <div className="p-4">
            {it.date ? (
              <p className="text-xs text-white/60">{formatDisplayDate(it.date)}</p>
            ) : (
              <p className="text-xs text-white/40"> </p>
            )}
            {it.caption ? (
              <p className="mt-1 text-sm text-white/85 leading-relaxed break-words">
                {it.caption}
              </p>
            ) : (
              <p className="mt-1 text-sm text-white/45"> </p>
            )}
          </div>
        )}
      </div>

      {/* Controles (sempre visíveis e alinhados) */}
      {slides.length > 1 ? (
        <div className="mt-3 w-full flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={prev}
            className="rounded-2xl px-4 py-2 text-xs border border-white/15 bg-white/5 text-white active:scale-[0.99] disabled:opacity-40"
            disabled={index === 0}
          >
            ←
          </button>

          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === index ? "bg-white" : "bg-white/25 hover:bg-white/45"
                }`}
                aria-label={`Ir para ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="rounded-2xl px-4 py-2 text-xs border border-white/15 bg-white/5 text-white active:scale-[0.99] disabled:opacity-40"
            disabled={index === slides.length - 1}
          >
            →
          </button>
        </div>
      ) : null}
    </div>
  );
}


export function SimpleGallery({ items, title = "Fotos", subtitle }: Props) {
  const grouped = useMemo(() => {
    const map = new Map<string, { key: string; label: string; items: Item[] }>();

    items.forEach((it) => {
      const key = normalizeDateKey(it.date) || "__no_date__";
      const label = key === "__no_date__" ? "Sem data" : formatDisplayDate(it.date);
      const entry = map.get(key) ?? { key, label, items: [] };
      entry.items.push(it);
      map.set(key, entry);
    });

    return Array.from(map.values()).sort((a, b) => {
      if (a.key === "__no_date__") return 1;
      if (b.key === "__no_date__") return -1;
      return a.key.localeCompare(b.key);
    });
  }, [items]);

  return (
    <section className="px-5 py-10 max-w-[840px] mx-auto">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      {subtitle ? <p className="text-sm text-white/70 mb-6">{subtitle}</p> : null}

      <div className="grid gap-8">
        {grouped.map((g) => (
          <motion.div
            key={g.key}
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-white/90">{g.label}</p>
              <p className="text-xs text-white/55">
                {g.items.length} foto{g.items.length > 1 ? "s" : ""}
              </p>
            </div>

            {g.items.length > 1 ? (
              <Carousel slides={g.items} />
            ) : (
              <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10">
                <div className="bg-black/25 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.items[0].src}
                    alt={g.items[0].caption ?? "Foto"}
                    className="block w-full h-auto object-contain"
                    loading="lazy"
                  />
                </div>

                {(g.items[0].caption || g.items[0].date) && (
                  <div className="p-4">
                    {g.items[0].date ? (
                      <p className="text-xs text-white/60">{formatDisplayDate(g.items[0].date)}</p>
                    ) : (
                      <p className="text-xs text-white/40"> </p>
                    )}
                    {g.items[0].caption ? (
                      <p className="mt-1 text-sm text-white/85 leading-relaxed break-words">
                        {g.items[0].caption}
                      </p>
                    ) : (
                      <p className="mt-1 text-sm text-white/45"> </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}