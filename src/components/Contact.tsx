import GitHubIcon from "./GitHubIcon";
import { useState } from "react";
import { Mail, Send, Download } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`پیام از ${name || "وب‌سایت"}`);
    const body = encodeURIComponent(`نام: ${name}\nایمیل: ${email}\n\n${message}`);
    window.location.href = `mailto:atefeharabmfa@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="reveal relative overflow-hidden py-14 md:py-28 section-tint-mix">
      <div className="blob w-96 h-96 bg-electric/15 -top-24 left-1/3" />
      <div className="blob w-80 h-80 bg-pink/15 bottom-0 -right-20" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow">Let's Work Together</p>
          <h2 className="section-title">تماس با من</h2>
          <p className="section-sub">برای همکاری در پروژه‌های دیجیتال، توسعه محصولات نرم‌افزاری و ایده‌های جدید آماده گفت‌وگو هستم.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={submit} className="bg-white rounded-2xl p-6 space-y-4 border border-lightblue shadow-sm">
            <div>
              <label className="text-sm text-muted mb-1 block">نام</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-lightblue/30 border border-borderc text-navy focus:outline-none focus:border-electric focus:bg-white transition"
                placeholder="نام شما"
              />
            </div>
            <div>
              <label className="text-sm text-muted mb-1 block">ایمیل</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-lightblue/30 border border-borderc text-navy focus:outline-none focus:border-electric focus:bg-white transition"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="text-sm text-muted mb-1 block">پیام</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="w-full px-4 py-2.5 rounded-xl bg-lightblue/30 border border-borderc text-navy focus:outline-none focus:border-electric focus:bg-white transition resize-none"
                placeholder="پیام شما..."
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send size={18} /> ارسال پیام
            </button>
          </form>

          <div className="space-y-4">
            <a href="mailto:atefeharabmfa@gmail.com" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-electric/40 transition block">
              <div className="w-11 h-11 rounded-xl bg-electric/10 flex items-center justify-center text-electric">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-muted">ایمیل</div>
                <div className="font-medium">atefeharabmfa@gmail.com</div>
              </div>
            </a>
            <a href="https://github.com/atefeharabb" target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-electric/40 transition block">
              <div className="w-11 h-11 rounded-xl bg-electric/10 flex items-center justify-center text-electric">
                <GitHubIcon size={20} />
              </div>
              <div>
                <div className="text-sm text-muted">GitHub</div>
                <div className="font-medium">github.com/atefeharabb</div>
              </div>
            </a>
            <a href="mailto:Velnixdigitall@gmail.com" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-electric/40 transition block">
              <div className="w-11 h-11 rounded-xl bg-electric/10 flex items-center justify-center text-electric">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-muted">ایمیل ولنیکس</div>
                <div className="font-medium">Velnixdigitall@gmail.com</div>
              </div>
            </a>
            <a href="https://instagram.com/velnixdigitall" target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-pink/40 transition block">
              <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-pink">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
              <div>
                <div className="text-sm text-muted">اینستاگرام ولنیکس</div>
                <div className="font-medium">@velnixdigitall</div>
              </div>
            </a>
            <a href={`${import.meta.env.BASE_URL}assets/resume/resume.pdf`} download className="btn-outline w-full justify-center">
              <Download size={18} /> دانلود رزومه
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
