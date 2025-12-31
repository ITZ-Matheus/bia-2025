"use client";

import { Section } from "./Section";

export type AudioTrack = { title: string; src: string; note?: string };

export function AudioMoments({ tracks }: { tracks: AudioTrack[] }) {
  return (
    <Section title="Áudios" subtitle="Pra lembrar pelo som também.">
      <div className="grid gap-3">
        {tracks.map((t, i) => (
          <div
            key={i}
            className="rounded-3xl border border-white/10 bg-white/5 p-4"
          >
            <p className="text-sm font-medium">{t.title}</p>
            <audio className="mt-3 w-full" controls preload="none" src={t.src} />
            {t.note ? (
              <p className="mt-2 text-xs text-white/60">{t.note}</p>
            ) : (
              <p className="mt-2 text-xs text-white/60">
                Se estiver no 4G, talvez demore um pouquinho pra carregar.
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
