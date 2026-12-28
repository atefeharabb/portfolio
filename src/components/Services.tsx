import {
  Boxes, Users, Sparkles, Code2, PenTool, Search, TrendingUp, FileText,
} from "lucide-react";
import { services } from "../data/skills";

const iconMap: Record<string, any> = {
  Boxes, Users, Sparkles, Code2, PenTool, Search, TrendingUp, FileText,
};

export default function Services() {
  return (
    <section id="services" className="reveal py-14 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-electric text-sm font-medium mb-2">حوزه‌های تخصصی من</p>
          <h2 className="section-title">What I Do</h2>
          <p className="section-sub">ترکیب مدیریت، تحلیل، طراحی و توسعه نرم‌افزار.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => {
            const Icon = iconMap[s.icon] || Boxes;
            return (
              <div key={s.title} className="glass rounded-2xl p-5 hover:border-electric/40 transition">
                <div className="w-11 h-11 rounded-xl bg-electric/10 flex items-center justify-center text-electric mb-4">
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
