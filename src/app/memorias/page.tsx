import Link from "next/link";
import { EnvelopeLetter } from "@/components/EnvelopeLetter";
import { SimpleGallery } from "@/components/SimpleGallery";
import { AudioMoments } from "@/components/AudioMoments";
import { Footer } from "@/components/Footer";
import { LETTER_TEXT, MOMENTS, PRINTS, TRACKS } from "@/components/data";

function parseDateLoose(input?: string): number {
  if (!input) return Number.POSITIVE_INFINITY;
  const s = input.trim();
  if (!s) return Number.POSITIVE_INFINITY;

  // DD/MM/YYYY
  const br = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (br) {
    const dd = Number(br[1]);
    const mm = Number(br[2]);
    const yy = Number(br[3]);
    const d = Date.UTC(yy, mm - 1, dd);
    return Number.isFinite(d) ? d : Number.POSITIVE_INFINITY;
  }

  // YYYY-MM-DD
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) {
    const yy = Number(iso[1]);
    const mm = Number(iso[2]);
    const dd = Number(iso[3]);
    const d = Date.UTC(yy, mm - 1, dd);
    return Number.isFinite(d) ? d : Number.POSITIVE_INFINITY;
  }

  const t = Date.parse(s);
  return Number.isFinite(t) ? t : Number.POSITIVE_INFINITY;
}

function sortByDateAsc<T extends { date?: string }>(items: T[]) {
  return [...items].sort((a, b) => parseDateLoose(a.date) - parseDateLoose(b.date));
}

function basenameNoExt(src: string): string {
  const clean = src.split("?")[0].split("#")[0];
  const base = clean.substring(clean.lastIndexOf("/") + 1);
  return base.replace(/\.[a-zA-Z0-9]+$/, "");
}

function endsWithZero(src: string): boolean {
  const base = basenameNoExt(src);
  return base.endsWith("0");
}

export default function MemoriasPage() {
  // Se PRINTS estiver vazio, você pode separar automaticamente pelo nome do arquivo:
  // "...0.jpg" (termina com 0) = Momento, caso contrário = Print.
  // (Só aplica se houver pelo menos 1 de cada tipo, pra não bagunçar quando ainda não renomeou.)
  const hasExplicitPrints = PRINTS.length > 0;

  let moments = MOMENTS;
  let prints = PRINTS;

  if (!hasExplicitPrints) {
    const hasMomentsByName = MOMENTS.some((it) => endsWithZero(it.src));
    const hasPrintsByName = MOMENTS.some((it) => !endsWithZero(it.src));
    if (hasMomentsByName && hasPrintsByName) {
      moments = MOMENTS.filter((it) => endsWithZero(it.src));
      prints = MOMENTS.filter((it) => !endsWithZero(it.src));
    }
  }

  const momentsSorted = sortByDateAsc(moments);
  const printsSorted = sortByDateAsc(prints);

  return (
    <main className="min-h-[100svh] w-full overflow-x-hidden">
      <header className="px-5 pt-10 pb-6 max-w-[720px] mx-auto">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_12px_50px_rgba(0,0,0,0.45)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-neutral-300">
                2025 → 2026
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Bianca
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                Uma lembrança feita com carinho. Desce com calma 🤍
              </p>
            </div>

            <Link
              href="/"
              className="rounded-2xl px-4 py-2 text-sm border border-white/15 bg-white/5 text-white active:scale-[0.99]"
            >
              Início
            </Link>
          </div>
        </div>
      </header>

      {/* Carta/envelope */}
      <EnvelopeLetter text={LETTER_TEXT} />

      {/* Fotos (nova lógica simples e confiável) */}
      <SimpleGallery
        title="Momentos"
        subtitle="Fotos em ordem (das mais antigas pras mais recentes)."
        items={momentsSorted}
      />

      {/* Prints (se existir) */}
      {printsSorted.length > 0 && (
        <SimpleGallery
          title="Prints"
          subtitle="Registros pequenos que viraram memória."
          items={printsSorted}
        />
      )}

      {/* Áudios */}
      <AudioMoments tracks={TRACKS} />

      <Footer />
    </main>
  );
}