"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { texts } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-(--border) bg-(--card)">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xl font-bold tracking-tighter text-primary-500">
          Ruan<span className="text-(--foreground)">Rubino</span>
        </div>

        <p className="text-sm opacity-70 text-center md:text-left">
          &copy; {currentYear} Ruan Rubino de Carvalho. {texts.footer.rights}
        </p>

        <div className="flex gap-4">
          <a href="https://github.com/RuanRubino" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/ruan-rubino/" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
