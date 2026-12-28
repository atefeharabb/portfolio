import GitHubIcon from "./GitHubIcon";
import { Mail, Download } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-lightblue bg-gradient-to-l from-lightblue/50 via-white to-lightpink/50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted">
          © {new Date().getFullYear()} Atefeh Arab. All rights reserved.
        </div>
        <div className="flex items-center gap-3">
          <a href="https://github.com/atefeharabb" target="_blank" rel="noreferrer" className="text-muted hover:text-navy transition">
            <GitHubIcon size={18} />
          </a>
          <a href="mailto:atefeharabmfa@gmail.com" className="text-muted hover:text-navy transition">
            <Mail size={18} />
          </a>
          <a href={`${import.meta.env.BASE_URL}assets/resume/resume.pdf`} download className="inline-flex items-center gap-2 text-sm text-electric hover:underline">
            <Download size={16} /> رزومه
          </a>
        </div>
      </div>
    </footer>
  );
}
