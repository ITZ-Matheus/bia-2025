"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

// `id` is strongly recommended to keep captions stable even if `src` repeats.
// We keep it optional for backwards compatibility with any existing data.
export type GalleryItem = { id?: string; src: string; caption?: string };

function itemKey(it: GalleryItem, idx: number) {
  // Guaranteed-unique key for React/Swiper + caption storage.
  // Uses explicit id if provided, otherwise falls back to a stable composite.
  return it.id?.trim() ? it.id.trim() : `${it.src}__${idx}`;
}

function storageKey(key: string) {
  return `bia2025:caption:${key}`;
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const searchParams = useSearchParams();
  const editMode = searchParams.get("edit") === "1";

  const [activeIndex, setActiveIndex] = useState(0);
  const [captions, setCaptions] = useState<Record<string, string>>({});

  // Load saved captions (edit mode helper)
  useEffect(() => {
    if (!editMode) return;
    const next: Record<string, string> = {};
    items.forEach((it, idx) => {
      const key = itemKey(it, idx);
      const saved = localStorage.getItem(storageKey(key));
      next[key] = saved ?? it.caption ?? "";
    });
    setCaptions(next);
  }, [editMode, items]);

  const resolvedCaption = (key: string, fallbackCaption?: string) => {
    // In edit mode, show what user typed.
    // Outside edit mode, show caption from data.ts only (so the recipient sees the intended final text).
    if (editMode) return captions[key] ?? "";
    return fallbackCaption ?? "";
  };

  const exportPayload = useMemo(() => {
    const payload = items.map((it, idx) => {
      const key = itemKey(it, idx);
      return {
        id: it.id ?? `img-${String(idx + 1).padStart(2, "0")}`,
        src: it.src,
        caption: (captions[key] ?? it.caption ?? "").trim(),
      };
    });
    return JSON.stringify(payload, null, 2);
  }, [captions, items]);

  async function copyCaptions() {
    try {
      await navigator.clipboard.writeText(exportPayload);
      alert("Legendas copiadas! Cole no seu data.ts 👍");
    } catch {
      alert("Não consegui copiar automaticamente. Se quiser, eu mostro o texto para copiar.");
    }
  }

  function setCaption(key: string, value: string) {
    setCaptions((prev) => ({ ...prev, [key]: value }));
    try {
      localStorage.setItem(storageKey(key), value);
    } catch {
      // ignore (private mode / blocked storage)
    }
  }

  return (
    <Section
      id="momentos"
      title="Momentos"
      subtitle={
        editMode
          ? "Modo edição: escreva suas legendas e depois copie para colar no data.ts."
          : "Alguns registros de 2025."
      }
      wide
    >
      {editMode ? (
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-[11px] text-white/60 leading-relaxed">
            Dica: abra com <span className="text-white/80">?edit=1</span> para editar as legendas
            (ex.: <span className="text-white/80">/</span>
            <span className="text-white/80">?edit=1</span>).
          </div>
          <button
            type="button"
            onClick={copyCaptions}
            className="shrink-0 rounded-2xl px-4 py-2 text-xs font-medium bg-white text-black active:scale-[0.99]"
          >
            Copiar legendas
          </button>
        </div>
      ) : null}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-3">
        <Swiper
          modules={[EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={650}
          spaceBetween={12}
          slidesPerView={1}
          watchSlidesProgress
          onSlideChange={(s) => setActiveIndex(s.activeIndex)}
        >
          {items.map((it, idx) => {
            const key = itemKey(it, idx);
            return (
              <SwiperSlide key={key} className="!h-auto">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  {/* Área da imagem com overlay leve */}
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <motion.img
                      src={it.src}
                      alt={it.caption ?? `Momento ${idx + 1}`}
                      className="block w-full h-[380px] sm:h-[440px] md:h-[520px] object-cover"
                      loading="lazy"
                      initial={{ opacity: 0, scale: 1.01 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      style={{ willChange: "transform, opacity" }}
                    />

                    {/* overlay suave (não apaga a foto) */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
                  </div>

                  <div className="p-4">
                    <motion.div
                      key={`cap:${key}:${activeIndex}`}
                      initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                    >
                      {editMode ? (
                        <div className="grid gap-2">
                          <p className="text-[11px] text-white/60">
                            Legenda (só você vê enquanto edita)
                          </p>
                          <textarea
                            value={captions[key] ?? ""}
                            onChange={(e) => setCaption(key, e.target.value)}
                            placeholder="Escreve aqui o que esse momento significa…"
                            rows={3}
                            className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none focus:border-white/25 focus:bg-white/[0.06]"
                          />
                        </div>
                      ) : resolvedCaption(key, it.caption) ? (
                        <p className="text-sm text-white/80 leading-relaxed">
                          {resolvedCaption(key, it.caption)}
                        </p>
                      ) : (
                        <p className="text-xs text-white/45"> </p>
                      )}
                    </motion.div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <p className="mt-3 text-[11px] text-white/50">
        {editMode
          ? "Arraste para navegar. Suas legendas ficam salvas neste aparelho."
          : "Dica: toque e arraste para o lado."}
      </p>
    </Section>
  );
}