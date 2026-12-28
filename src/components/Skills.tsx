import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="reveal relative overflow-hidden py-14 md:py-28 bg-white">
      <div className="blob w-80 h-80 bg-lightblue/80 -top-24 -left-20" />
      <div className="blob w-72 h-72 bg-lightpink/80 -bottom-20 -right-16" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow">مهارت‌ها و ابزارها</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((g, gi) => (
            <div key={g.title} className={`rounded-2xl p-6 border shadow-sm ${["card-blue border-lightblue", "bg-white border-borderc", "card-pink border-lightpink"][gi % 3]}`}>
              <h3 className={`font-bold mb-4 ${gi % 3 === 0 ? "text-electric" : gi % 3 === 2 ? "text-pink" : "text-navy"}`}>{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it.name} className="px-3 py-1.5 rounded-lg bg-white/80 text-sm text-navy border border-white">
                    {it.name}
                    {it.level && <span className="text-muted text-xs mr-1">· {it.level}</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
