import {
  Boxes, Users, Sparkles, Code2, PenTool, Search, TrendingUp, FileText,
} from "lucide-react";
import { services } from "../data/skills";

const iconMap: Record<string, any> = {
  Boxes, Users, Sparkles, Code2, PenTool, Search, TrendingUp, FileText,
};

export default function Services() {
  return (
    <section id="services" className="reveal relative overflow-hidden py-14 md:py-28 bg-white">
      <div className="blob w-80 h-80 bg-lightpink/70 -top-24 left-1/4" />
      <div className="blob w-72 h-72 bg-lightblue/70 -bottom-20 right-0" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow-pink">حوزه‌های تخصصی من</p>
          <h2 className="section-title">What I Do</h2>
          <p className="section-sub">ترکیب مدیریت، تحلیل، طراحی و توسعه نرم‌افزار.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || Boxes;
            const blue = i % 2 === 0;
            return (
              <div key={s.title} className={`rounded-2xl p-5 bg-white border shadow-sm hover:-translate-y-1 transition duration-300 ${blue ? "border-lightblue hover:border-electric/40" : "border-lightpink hover:border-pink/50"}`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${blue ? "bg-lightblue text-electric" : "bg-lightpink text-pink"}`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-6">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
