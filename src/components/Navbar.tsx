"use client";

import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { language, toggleLanguage, texts } = useLanguage();

  const navLinks = [
    { name: texts.navbar.links.home, href: "#home" },
    { name: texts.navbar.links.about, href: "#about" },
    { name: texts.navbar.links.projects, href: "#projects" },
    { name: texts.navbar.links.skills, href: "#skills" },
    { name: texts.navbar.links.contact, href: "#contact" },
  ];

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section
      const sections = ["home", "about", "projects", "skills", "contact"];
      let current = "";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 150) {
          current = section;
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    // Um pequeno timeout ajuda o navegador mobile a processar o evento de fechar o menu antes de rolar
    setTimeout(() => {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        // Desconta a altura do menu para que a barra não tampe o título no celular
        const navHeight = window.innerWidth < 768 ? 50 : 100
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    }, 50); // 50ms é geralmente imperceptível visualmente, mas suficiente para o JS/DOM estabilizar
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass shadow-md py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleClick(e, "#home")} className="text-2xl font-bold tracking-tighter text-primary-500">
          Ruan<span className="text-(--foreground)">Rubino</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-6">
            {navLinks.map((link) => (

              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`text-sm font-medium transition-colors hover:text-primary-500 ${activeSection === link.href.substring(1)
                  ? "text-primary-500 font-semibold"
                  : "text-(--foreground) opacity-80"
                  }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 rounded-full text-sm font-semibold hover:bg-(--border) transition-colors border border-(--border)"
            aria-label="Toggle Language"
          >
            {language === "pt" ? "EN" : "PT"}
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-(--border) transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded-full text-xs font-semibold hover:bg-(--border) transition-colors border border-(--border)"
            aria-label="Toggle Language"
          >
            {language === "pt" ? "EN" : "PT"}
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-(--border) transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-(--foreground)"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass overflow-hidden"
          >
            <div className="flex flex-col items-center py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`text-lg font-medium transition-colors ${activeSection === link.href.substring(1)
                    ? "text-primary-500"
                    : "text-(--foreground)"
                    }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
