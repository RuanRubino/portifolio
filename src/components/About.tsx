"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { texts } = useLanguage();
  const highlights = texts.about.highlights;

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center">
            {texts.about.title} <span className="text-primary-500">{texts.about.titleHighlight}</span>
          </h2>

          <div className="glass rounded-3xl p-8 md:p-12 shadow-xl shadow-(--border)]">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg opacity-80 leading-relaxed mb-6">
                  {texts.about.paragraph1}
                </p>
                <p className="text-lg opacity-80 leading-relaxed">
                  {texts.about.paragraph2}
                </p>
              </div>

              <div className="space-y-4 bg-(--background)]/50 p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4">{texts.about.highlightsTitle}</h3>
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="text-primary-500) shrink-0 mt-1" size={20} />
                    <span className="opacity-90">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
