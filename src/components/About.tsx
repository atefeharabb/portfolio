export default function About() {
  return (
    <section id="about" className="reveal py-14 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-electric text-sm font-medium mb-2">درباره من</p>
          <h2 className="section-title">ترکیب مدیریت، فناوری و هوش مصنوعی</h2>
          <p className="section-sub">
            دانشجوی مهندسی کامپیوتر، فعال در حوزه فناوری اطلاعات و یکی از اعضای اصلی شکل‌گیری Velnix Digital Solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-5 text-slate-700 leading-8">
            <p>
              عاطفه عرب، مدیر توسعه کسب‌وکار ولنیکس، دانشجوی مهندسی کامپیوتر و از اعضای اصلی شکل‌گیری و توسعه Velnix Digital Solution است.
            </p>
            <p>
              او مسئول هدایت مسیر توسعه کسب‌وکار، مدیریت کلان فعالیت‌های تیم، شناسایی فرصت‌های همکاری، ارتباط با مشتریان و شرکای تجاری و پیشبرد اهداف توسعه‌ای ولنیکس است.
            </p>
            <p>
              علاقه اصلی او در حوزه فناوری، طراحی و توسعه محصولات دیجیتال، توسعه وب و استفاده از ابزارهای هوش مصنوعی برای بهبود فرایندهای طراحی و برنامه‌نویسی است.
            </p>
            <p>
              او تلاش می‌کند با ایجاد ارتباط میان ایده، طراحی، فناوری و نیاز بازار، مسیر تبدیل ایده‌های دیجیتال به محصولات قابل اجرا را هدایت کند.
            </p>
            <p className="text-muted text-sm">
              نقطه تمایز من ترکیب مدیریت، تحلیل، طراحی، توسعه نرم‌افزار و استفاده از هوش مصنوعی برای تبدیل ایده‌ها به محصولات دیجیتال واقعی است.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "مدیریت محصول", value: "Product" },
              { label: "رهبری تیم", value: "Team" },
              { label: "توسعه فرانت‌اند", value: "Frontend" },
              { label: "هوش مصنوعی", value: "AI" },
            ].map((b) => (
              <div key={b.label} className="glass rounded-2xl p-5">
                <div className="text-2xl font-bold text-electric">{b.value}</div>
                <div className="text-sm text-muted mt-1">{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
