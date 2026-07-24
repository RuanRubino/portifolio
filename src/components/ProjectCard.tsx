"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  viewProjectLabel?: string;
}

export function ProjectCard({ title, description, tags, imageUrl, demoUrl, githubUrl, viewProjectLabel = "Ver Projeto" }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass overflow-hidden rounded-2xl flex flex-col h-full border border-(--border) transition-all hover:shadow-2xl hover:shadow-(--color-primary-500)/20"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-(--border)">
        {/* Placeholder image representation */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-110"
          style={{ backgroundImage: `url(${imageUrl})` }}
        >
          {!imageUrl && (
            <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 text-slate-500 text-sm font-medium">
              Image Preview
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col grow">
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="opacity-70 mb-4 grow line-clamp-3 text-sm leading-relaxed">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-3 py-1 bg-primary-500/10 text-primary-500 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <ExternalLink size={16} /> {viewProjectLabel}
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#24292e] text-white hover:bg-[#1b1f23] rounded-lg text-sm font-medium transition-colors"
            >
              <FaGithub size={16} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
