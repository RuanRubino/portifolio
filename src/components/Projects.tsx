"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { useLanguage } from "@/context/LanguageContext";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Projects() {
  const { texts } = useLanguage();

  return (
    <section id="projects" className="py-20 md:py-32 bg-(--background)">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {texts.projects.title} <span className="text-primary-500">{texts.projects.titleHighlight}</span>
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            {texts.projects.subtitle}
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8"
        >
          {texts.projects.items.map((project, index) => (
            <motion.div key={index} variants={item}>
              <ProjectCard {...project} viewProjectLabel={texts.projects.viewProject} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
