import GitHubIcon from "./GitHubIcon";
import { ExternalLink, ArrowUpRight, Mail } from "lucide-react";
import { featuredProjects, otherProjects } from "../data/projects";

function ProjectCard({ p, big }: { p: any; big?: boolean }) {
  const imgSrc = p.image ? `${import.meta.env.BASE_URL}${p.image.replace(/^\//, "")}` : null;
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-borderc hover:border-electric/50 shadow-sm hover:shadow-[0_18px_45px_-25px_rgba(37,99,235,0.55)] transition-all duration-300 flex flex-col">
      <div className={`relative ${big ? "h-44" : "h-32"} bg-secondary overflow-hidden`}>
        {imgSrc ? (
          <img src={imgSrc} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        ) : (
          <>
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-electric/20 blur-2xl group-hover:bg-electric/30 transition" />
            <span className="relative text-3xl md:text-4xl font-bold text-muted tracking-widest flex items-center justify-center h-full">
              {p.titleEn?.split(" ")[0] || p.title}
            </span>
          </>
        )}
        <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded-md bg-black/50 text-white backdrop-blur">
          {p.category}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold mb-1">{p.title}</h3>
        <p className="text-sm text-muted leading-6 mb-3">{p.desc}</p>
        <p className="text-xs text-electric mb-3">{p.role}</p>
        {p.tech && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {p.tech.map((t: string) => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-lightblue/70 text-navy">{t}</span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2 mt-auto">
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-navy hover:text-electric transition">
              مشاهده وب‌سایت <ExternalLink size={14} />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition">
              <GitHubIcon size={14} /> سورس کد
            </a>
          )}
          {p.instagram && (
            <a href={p.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-pink hover:text-navy transition">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> اینستاگرام
            </a>
          )}
          {p.email && (
            <a href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition">
              <Mail size={14} /> ایمیل
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="reveal relative overflow-hidden py-14 md:py-28 section-tint-blue">
      <div className="blob w-96 h-96 bg-electric/15 top-10 -right-24" />
      <div className="blob w-80 h-80 bg-pink/10 bottom-10 -left-20" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow">پروژه‌های منتخب</p>
          <h2 className="section-title">نمونه‌کارهای واقعی</h2>
          <p className="section-sub">پروژه‌هایی که در طراحی، توسعه یا مدیریت آن‌ها نقش داشته‌ام.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {featuredProjects.map((p) => <ProjectCard key={p.id} p={p} big />)}
        </div>

        <h3 className="text-xl font-bold mb-5 text-navy flex items-center gap-3">
          <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-electric to-pink" />
          سایر پروژه‌ها
        </h3>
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