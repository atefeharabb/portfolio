import { GraduationCap } from "lucide-react";
import { education } from "../data/skills";

export default function Education() {
  return (
    <section id="education" className="reveal py-20 md:py-28 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-electric text-sm font-medium mb-2">تحصیلات</p>
          <h2 className="section-title">Education</h2>
        </div>
        <div className="glass rounded-2xl p-6 flex items-start gap-4 max-w-xl">
          <div className="w-12 h-12 rounded-xl bg-electric/10 flex items-center justify-center text-electric shrink-0">
            <GraduationCap size={24} />
          </div>
          <div>
            <h3 className="font-bold">{education.degree}</h3>
            <p className="text-muted text-sm">{education.place}</p>
            <p className="text-xs text-pink mt-1">{education.status}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
