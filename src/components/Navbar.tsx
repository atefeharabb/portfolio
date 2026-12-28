import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const links = [
  { id: "home", label: "خانه" },
  { id: "about", label: "درباره من" },
  { id: "projects", label: "پروژه‌ها" },
  { id: "services", label: "تخصص‌ها" },
  { id: "experience", label: "سوابق" },
  { id: "gallery", label: "طراحی‌ها" },
  { id: "contact", label: "تماس" },
];

export default function Navbar({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-borderc">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#home" onClick={(e) => { e.preventDefault(); go("home"); }} className="font-bold text-lg">
          <span className="text-electric">Atefeh</span> Arab
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                active === l.id ? "text-electric bg-lightblue/70" : "text-muted hover:text-electric hover:bg-lightblue/40"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`${import.meta.env.BASE_URL}assets/resume/resume.pdf`} download className="hidden sm:inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-electric/10 text-electric hover:bg-electric/20 transition">
            <Download size={16} /> رزومه
          </a>
          <button className="md:hidden p-2 text-navy" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-borderc bg-deep">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`text-right px-3 py-2 rounded-lg text-sm ${
                  active === l.id ? "text-navy bg-navy/5" : "text-muted"
                }`}
              >
                {l.label}
              </button>
            ))}
            <a href={`${import.meta.env.BASE_URL}assets/resume/resume.pdf`} download className="mt-2 inline-flex items-center justify-center gap-2 text-sm px-4 py-2 rounded-lg bg-electric text-white">
              <Download size={16} /> دانلود رزومه
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
