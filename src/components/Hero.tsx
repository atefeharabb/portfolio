import GitHubIcon from "./GitHubIcon";
import { Download, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="reveal relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-electric/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-pink/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/5 border border-slate-200 text-xs text-muted mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              آماده همکاری
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              عاطفه <span className="text-electric">عرب</span>
            </h1>
            <p className="mt-3 text-lg md:text-xl text-muted font-medium">
              Digital Product &amp; Team Manager
              <span className="text-slate-400 mx-2">|</span>
              AI-Assisted Frontend Developer
            </p>
            <p className="mt-6 text-base md:text-lg text-slate-700 leading-8 max-w-xl">
              ایده‌ها را تحلیل می‌کنم، محصولات دیجیتال را طراحی می‌کنم و با کمک فناوری و هوش مصنوعی به واقعیت تبدیلشان می‌کنم.
            </p>
            <p className="mt-2 text-sm text-muted font-en tracking-wide">
              Turning Ideas Into Digital Products.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary"
              >
                مشاهده پروژه‌ها
                <ArrowDown size={18} />
              </button>
              <a href={`${import.meta.env.BASE_URL}assets/resume/resume.pdf`} download className="btn-outline">
                <Download size={18} /> دانلود رزومه
              </a>
              <a
                href="https://github.com/atefeharabb"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <GitHubIcon size={18} /> GitHub
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2 relative flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-electric/40 to-pink/40 blur-2xl" />
              <img
                src={`${import.meta.env.BASE_URL}assets/portrait/portrait.webp`}
                alt="عاطفه عرب"
                className="relative w-64 h-80 sm:w-72 sm:h-96 object-cover rounded-3xl border border-slate-200 shadow-2xl animate-float"
                loading="eager"
              />
            </div>
            {/* code window */}
            <div className="hidden lg:block absolute -bottom-6 -left-10 glass rounded-xl px-4 py-3 text-xs font-en shadow-xl w-56">
              <div className="flex gap-1.5 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <pre className="text-muted leading-5">
{`const atefeh = {
  role: "Product Manager",
  skills: ["UI/UX","AI","Frontend"],
  vibe: "coding"
};`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
