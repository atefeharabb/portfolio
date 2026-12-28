import { Briefcase } from "lucide-react";
import { experience } from "../data/skills";

export default function Experience() {
  return (
    <section id="experience" className="reveal py-14 md:py-28 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-electric text-sm font-medium mb-2">سوابق اجرایی</p>
          <h2 className="section-title">تجربه حرفه‌ای</h2>
        </div>
        <div className="relative border-r-2 border-slate-200 pr-6 space-y-8">
          {experience.map((e, i) => (
            <div key={i} className="relative">
              <span className="absolute -right-[31px] top-1 w-4 h-4 rounded-full bg-electric border-4 border-deep" />
              <div className="glass rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{e.role}</h3>
                    <p className="text-sm text-muted">{e.org}</p>
                  </div>
                  <Briefcase className="text-electric shrink-0" size={20} />
                </div>
                {e.period && <p className="text-xs text-pink mb-3">{e.period}</p>}
                <ul className="space-y-2">
                  {e.points.map((pt, j) => (
                    <li key={j} className="text-sm text-slate-700 leading-6 flex gap-2">
                      <span className="text-electric mt-1.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
