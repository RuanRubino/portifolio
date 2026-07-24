"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";

const projectsData = [
  {
    title: "Dashboard Análise de Dados",
    description: "Um dashboard interativo desenvolvido em Power BI para análise de empresas Uniocórnio em todo o mundo.",
    tags: ["Power BI", "DAX", "Data Modeling"],
    imageUrl: "/unicorn.png", // Left empty to use the fallback until actual images are added
    demoUrl: "https://app.powerbi.com/view?r=eyJrIjoiYmMzZDk5Y2MtMjlkOC00YThiLWJlNWMtNjJkOGU5YjQ1N2E0IiwidCI6IjMwYjFlNWVhLWUwNWUtNGE3Ny05OWQzLWEzYzYyYzMyODc4NCJ9"
  },
  {
    title: "Classificação de Melanoma",
    description: "Modelo preditivo criado em Python para prever a Classificação de tipos de cancêr de pele.",
    tags: ["Python", "Scikit-learn", "Pandas", "TensorFlow", "NumPy"],
    imageUrl: "/melanoma.jpg",
    githubUrl: "https://github.com/RuanRubino/melanoma_classification_ai",
  },
  {
    title: "Site promocional",
    description: "Site profissional focado em exposição de novas campanhas",
    tags: ["React", "JavaScript", "Figma"],
    imageUrl: "https://promocaofoztintas.com.br/carrossel/carrossel1.png",
    demoUrl: "https://promocaofoztintas.com.br/petcolors"
  },
  {
    title: "Classificação de vagas de estacionamento",
    description: "Desenvolvimento de um modelo capaz de identificar vagas ociosas e ocupadas, auxiliando no projeto de cidades inteligentes. (Otimização bayesiana)",
    tags: ["Python", "NumPy", "Pandas",],
    imageUrl: "/PK.png",
    githubUrl: "https://github.com/RuanRubino/yolo-CNR",
  }
];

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
  return (
    <section id="projects" className="py-20 md:py-32 bg-(--background)">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Meus <span className="text-primary-500">Projetos</span>
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Uma seleção dos meus melhores trabalhos envolvendo análise de dados, dashboards e desenvolvimento de ferramentas.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8"
        >
          {projectsData.map((project, index) => (
            <motion.div key={index} variants={item}>
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
