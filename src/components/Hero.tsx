"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from 'next/image'

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 flex items-center justify-center min-h-screen">
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary-500 font-semibold tracking-wide uppercase mb-2"
          >
            Olá, eu sou
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
          >
            Ruan Rubino de Carvalho
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-4xl font-medium opacity-80 mb-6"
          >
            Data Analyst / Full stack Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl opacity-70 mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed"
          >
            Transformo dados complexos em insights relevantes. Especialista em dashboards interativos, modelagem de dados e soluções de Business Intelligence que impulsionam resultados.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-medium transition-all shadow-lg shadow-(--color-primary-500)/30 hover:shadow-(--color-primary-500)/50 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Ver Projetos <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-(--card) text-(--foreground) border border-(--border) hover:border-primary-500 rounded-full font-medium transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Contato
            </a>
          </motion.div>
        </div>

        {/* Image/Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, type: "spring" }}
          className="relative w-64 h-64 md:w-96 md:h-96"
        >
          <div className="absolute inset-0 bg-linear-to-tr from-primary-600 to-purple-500 rounded-full blur-3xl opacity-20 dark:opacity-30 animate-pulse"></div>
          <div className="relative w-full h-full rounded-2xl md:rounded-[3rem] overflow-hidden border-4 border-(--border) shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            {/* Placeholder for real image */}
            <div className="w-full h-full bg-linear-to-br from-gray-200 to-gray-300 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center">
              <span className="text-6xl font-bold text-gray-400 dark:text-slate-700"><Image src="/eu2.jpeg" alt="Picture of Mes" fill={true} /></span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
