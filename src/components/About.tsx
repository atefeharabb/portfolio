export default function About() {
  return (
    <section id="about" className="reveal relative overflow-hidden py-14 md:py-28 section-tint-mix">
      <div className="blob w-80 h-80 bg-lightblue/70 -top-16 -left-24" />
      <div className="blob w-72 h-72 bg-lightpink/80 bottom-0 -right-20" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow">درباره من</p>
          <h2 className="section-title">ترکیب مدیریت، فناوری و هوش مصنوعی</h2>
          <p className="section-sub">
            دانشجوی مهندسی کامپیوتر، فعال در حوزه فناوری اطلاعات و یکی از اعضای اصلی شکل‌گیری Velnix Digital Solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-5 text-muted leading-8">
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
              { label: "مدیریت محصول", value: "Product", tint: "card-blue", color: "text-electric" },
              { label: "رهبری تیم", value: "Team", tint: "card-pink", color: "text-pink" },
              { label: "توسعه فرانت‌اند", value: "Frontend", tint: "card-pink", color: "text-navy" },
              { label: "هوش مصنوعی", value: "AI", tint: "card-blue", color: "text-electric" },
            ].map((b) => (
              <div key={b.label} className={`${b.tint} rounded-2xl p-5 border border-white shadow-sm`}>
                <div className={`text-2xl font-bold ${b.color}`}>{b.value}</div>
                <div className="text-sm text-muted mt-1">{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
