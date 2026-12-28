import { GraduationCap } from "lucide-react";
import { education } from "../data/skills";

export default function Education() {
  return (
    <section id="education" className="reveal relative overflow-hidden py-14 md:py-28 section-tint-blue">
      <div className="blob w-72 h-72 bg-pink/10 top-0 right-1/4" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow">تحصیلات</p>
          <h2 className="section-title">Education</h2>
        </div>
        <div className="bg-white rounded-2xl p-6 flex items-start gap-4 max-w-xl border border-lightblue shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-lightpink flex items-center justify-center text-pink shrink-0">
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
