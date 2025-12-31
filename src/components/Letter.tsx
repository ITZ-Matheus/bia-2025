import { Section } from "./Section";

export function Letter({ text }: { text: string }) {
  const paragraphs = text
    .split(/\n\s*\n/g)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <Section id="carta" title="Carta" subtitle="Do jeitinho que você merece ler.">
      <article className="rounded-3xl border border-white/10 bg-white/5 p-6 leading-relaxed">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-sm text-white/90 mb-4 last:mb-0">
            {p}
          </p>
        ))}
      </article>
    </Section>
  );
}
