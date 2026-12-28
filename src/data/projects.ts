export type Project = {
  id: string;
  title: string;
  titleEn?: string;
  desc: string;
  category: string;
  role: string;
  tech?: string[];
  image?: string;
  link?: string;
  github?: string;
  instagram?: string;
  email?: string;
  featured?: boolean;
};

export const featuredProjects: Project[] = [
  {
    id: "zouchan",
    title: "Zouchan",
    titleEn: "Zouchan Copper Industries",
    desc: "وب‌سایت شرکتی صنایع مس ذوچن — معرفی محصولات و آلیاژهای مس با دسترسی سه‌زبانه فارسی، انگلیسی و ترکی.",
    category: "وب‌سایت شرکتی",
    role: "طراحی و توسعه وب‌سایت",
    image: "/assets/projects/zouchan.webp",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    link: "https://www.zouchan.com/",
    github: "https://github.com/atefeharabb/zochan",
    featured: true,
  },
  {
    id: "milad-hybrid",
    title: "Milad Hybrid",
    titleEn: "Milad Hybrid Car Clinic",
    desc: "وب‌سایت کلینیک تخصصی خودروهای هیبریدی — تعمیر، بازسازی باتری، نگهداری و خدمات حرفه‌ای خودرو.",
    category: "وب‌سایت تبلیغاتی",
    role: "طراحی و توسعه وب‌سایت",
    image: "/assets/projects/milad-hybrid.webp",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://miladhybrid.com/",
    github: "https://github.com/atefeharabb/milad-hybrid",
    featured: true,
  },
  {
    id: "velnix",
    title: "Velnix",
    titleEn: "Velnix Digital Solution",
    desc: "سامانه رزرو آنلاین خدمات زیبایی و پروژه توسعه محصول ولنیکس — پلتفرم نوبت‌دهی آنلاین با پنل ارائه‌دهندگان و پنل مدیریت.",
    category: "پلتفرم وب",
    role: "تحلیل محصول · طراحی تجربه کاربری · توسعه",
    image: "/assets/projects/velnix.webp",
    tech: ["HTML", "CSS", "JavaScript"],
    instagram: "https://instagram.com/velnixdigitall",
    email: "Velnixdigitall@gmail.com",
    github: "https://github.com/atefeharabb/velnix",
    featured: true,
  },
  {
    id: "qadam-be-qadam",
    title: "Qadam Be Qadam",
    titleEn: "Qadam Be Qadam",
    desc: "پلتفرم آموزشی ساخت وب‌سایت با کمک هوش مصنوعی — پیشنهاد قالب، پیش‌نمایش زنده و خروجی HTML یا ZIP.",
    category: "پلتفرم آموزشی",
    role: "ایده‌پردازی · تحلیل · مدیریت محصول",
    image: "/assets/projects/qadambeqadam.webp",
    tech: ["JavaScript", "HTML", "CSS"],
    link: "https://qadam-be-qadam.ir/",
    github: "https://github.com/atefeharabb/qadambeqadam",
    featured: true,
  },
];

export const otherProjects: Project[] = [
  {
    id: "aurelle",
    title: "Aurelle",
    titleEn: "Aurelle Clothing Store",
    desc: "فروشگاه آنلاین پوشاک مدرن با طراحی تمیز و تجربه کاربری ساده.",
    category: "فروشگاه آنلاین",
    role: "توسعه وب",
    image: "/assets/projects/aurelle.webp",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://atefeharabb.github.io/aurelle/",
    github: "https://github.com/atefeharabb/aurelle",
  },
  {
    id: "rahkar-yadak",
    title: "Rahkar Yadak",
    titleEn: "Rahkar Yadak",
    desc: "پلتفرم آنلاین خرید قطعات یدکی خودرو با کاتالوگ سازمان‌یافته و جستجوی آسان.",
    category: "فروشگاه آنلاین",
    role: "توسعه وب",
    image: "/assets/projects/rahkar-yadak.webp",
    tech: ["EJS", "HTML", "CSS", "JavaScript"],
    link: "https://atefeharabb.github.io/rahkar-yadak/",
    github: "https://github.com/atefeharabb/rahkar-yadak",
  },
  {
    id: "velnixnail",
    title: "Velnix Nail",
    titleEn: "Velnix Nail",
    desc: "پلتفرم رزرو آنلاین نوبت برای هنرمندان ناخن — پروفایل، مدیریت نوبت‌ها و گالری کارها.",
    category: "پلتفرم رزرو",
    role: "توسعه وب",
    image: "/assets/projects/velnixnail.webp",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    link: "https://velnixdigitall.ir",
    github: "https://github.com/atefeharabb/velnixnail",
  },
  {
    id: "khane-hoshmand",
    title: "Khane Hoshmand",
    titleEn: "Smart Home",
    desc: "پلتفرم خانه هوشمند — مدیریت دستگاه‌ها، کنترل از راه دور و اتوماسیون خانه.",
    category: "پلتفرم IoT",
    role: "توسعه وب",
    image: "/assets/projects/khane-hoshmand.webp",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://atefeharabb.github.io/khane-hoshmand/",
    github: "https://github.com/atefeharabb/khane-hoshmand",
  },
];
