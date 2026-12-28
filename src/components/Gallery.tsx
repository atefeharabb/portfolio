import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { logos, designs } from "../data/gallery";

type Item = { src: string; title: string; group: "logo" | "design" };

const items: Item[] = [
  ...logos.map((f, i) => ({ src: `${import.meta.env.BASE_URL}assets/logos/${f}`, title: `لوگو ${i + 1}`, group: "logo" as const })),
  ...designs.map((f, i) => ({ src: `${import.meta.env.BASE_URL}assets/designs/${f}`, title: `طراحی ${i + 1}`, group: "design" as const })),
];

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | "logo" | "design">("all");
  const [active, setActive] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filtered = items.filter((it) => filter === "all" || it.group === filter);

  const close = () => setActive(null);
  const prev = useCallback(() => {
    if (active === null) return;
    setActive((a) => (a! - 1 + filtered.length) % filtered.length);
  }, [active, filtered.length]);
  const next = useCallback(() => {
    if (active === null) return;
    setActive((a) => (a! + 1) % filtered.length);
  }, [active, filtered.length]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, prev, next]);

  return (
    <section id="gallery" className="reveal relative overflow-hidden py-14 md:py-28 section-tint-mix">
      <div className="blob w-80 h-80 bg-pink/15 top-0 -left-20" />
      <div className="blob w-80 h-80 bg-electric/10 bottom-0 -right-20" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow-pink">طراحی‌ها و هویت‌های بصری</p>
          <h2 className="section-title">Logo &amp; Graphic Design</h2>
          <p className="section-sub">آثار گرافیکی و لوگوهای طراحی‌شده.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { key: "all", label: "همه" },
            { key: "logo", label: "لوگو" },
            { key: "design", label: "طراحی گرافیکی" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as any)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                filter === f.key ? "bg-electric text-white shadow-sm" : "bg-white text-muted border border-borderc hover:text-electric hover:border-electric/40"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="text-muted text-sm self-center mr-2">
            <Filter size={14} className="inline ml-1" /> {filtered.length} اثر
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {(showAll ? filtered : filtered.slice(0, 8)).map((it, idx) => (
            <button
              key={it.src}
              onClick={() => setActive(showAll ? idx : idx)}
              className="group relative aspect-square overflow-hidden rounded-xl bg-white border border-borderc hover:border-pink/50 hover:shadow-[0_16px_35px_-22px_rgba(244,114,182,0.7)] transition"
            >
              <img src={it.src} alt={it.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                <span className="text-xs text-white">{it.title}</span>
              </div>
            </button>
          ))}
        </div>
        {filtered.length > 8 && !showAll && (
          <div className="mt-6 text-center">
            <button onClick={() => setShowAll(true)} className="btn-outline">
              نمایش همه ({filtered.length})
            </button>
          </div>
        )}
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={close}>
          <button onClick={close} className="absolute top-4 left-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20">
            <X size={24} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronRight size={28} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronLeft size={28} />
          </button>
          <img
            src={filtered[active].src}
            alt={filtered[active].title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
          />
          <div className="absolute bottom-4 text-white/70 text-sm">{filtered[active].title}</div>
        </div>
      )}
    </section>
  );
}
