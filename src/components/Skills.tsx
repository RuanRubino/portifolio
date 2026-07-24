"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Power BI", level: 95 },
  { name: "React / Next.js", level: 95 },
  { name: "SQL", level: 90 },
  { name: "JavaScript", level: 90 },
  { name: "Python", level: 80 },
  { name: "C++", level: 70 },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Minhas <span className="text-primary-500">Habilidades</span>
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Ferramentas e tecnologias que utilizo para criar soluções.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {skills.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="opacity-70 text-sm">{skill.level}%</span>
                </div>
                <div className="h-3 w-full bg-(--border) rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                    className="h-full bg-linear-to-r from-primary-600 to-primary-400 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 glass p-8 rounded-2xl flex flex-wrap justify-center gap-4 border border-(--border)"
          >
            {["DAX", "Power Query", "Pandas", "NumPy", "PostgreSQL", "Git", "Figma", "Tailwind CSS"].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-(--background) border border-(--border) rounded-xl text-sm font-medium hover:border-primary-500 transition-colors cursor-default">
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
