import GitHubIcon from "./GitHubIcon";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects } from "../data/projects";

function ProjectCard({ p, big }: { p: any; big?: boolean }) {
  return (
    <article className="group glass rounded-2xl overflow-hidden hover:border-electric/40 transition-all duration-300">
      <div className={`relative ${big ? "h-48" : "h-36"} bg-gradient-to-br from-secondary to-deep flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-electric/20 blur-2xl group-hover:bg-electric/30 transition" />
        <span className="relative text-3xl md:text-4xl font-bold text-white/20 tracking-widest">
          {p.titleEn?.split(" ")[0] || p.title}
        </span>
        <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded-md bg-white/10 text-muted">
          {p.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold mb-1">{p.title}</h3>
        <p className="text-sm text-muted leading-6 mb-3">{p.desc}</p>
        <p className="text-xs text-electric mb-3">{p.role}</p>
        {p.tech && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {p.tech.map((t: string) => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-muted">{t}</span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-white hover:text-electric transition">
              مشاهده وب‌سایت <ExternalLink size={14} />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-white transition">
              <GitHubIcon size={14} /> سورس کد
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="reveal py-20 md:py-28 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-electric text-sm font-medium mb-2">پروژه‌های منتخب</p>
          <h2 className="section-title">نمونه‌کارهای واقعی</h2>
          <p className="section-sub">پروژه‌هایی که در طراحی، توسعه یا مدیریت آن‌ها نقش داشته‌ام.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {featuredProjects.map((p) => <ProjectCard key={p.id} p={p} big />)}
        </div>

        <h3 className="text-xl font-bold mb-5 text-white/90">سایر پروژه‌ها</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherProjects.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>

        <div className="mt-8 text-center">
          <a href="https://github.com/atefeharabb" target="_blank" rel="noreferrer" className="btn-outline inline-flex">
            مشاهده همه در GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
