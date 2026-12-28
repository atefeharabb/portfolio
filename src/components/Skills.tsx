import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="reveal py-14 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-electric text-sm font-medium mb-2">مهارت‌ها و ابزارها</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((g) => (
            <div key={g.title} className="glass rounded-2xl p-6">
              <h3 className="font-bold mb-4 text-electric">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it.name} className="px-3 py-1.5 rounded-lg bg-slate-900/5 text-sm text-slate-800 border border-slate-200">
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
