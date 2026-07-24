"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useState } from "react";
import React from "react";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        setIsSent(true);
        setName("");
        setEmail("");
        setMessage("");

        setTimeout(() => setIsSent(false), 5000);
      } else {
        alert("Ocorreu um erro ao enviar a mensagem. Verifique a configuração do MailerSend!");
      }
    } catch (error) {
      console.error("Erro no envio:", error);
      alert("Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-(--background)">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Vamos <span className="text-primary-500">Conversar!</span>
            </h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Tem um projeto em mente ou precisa de uma consultoria em dados? Entre em contato.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold mb-6">Informações de Contato</h3>

              <a href="mailto:ruanrubino@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-(--border) group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm opacity-70">Email</p>
                  <p className="font-medium">ruanrubino@gmail.com</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/ruan-rubino/" target="blank" className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-(--border) group-hover:bg-[#0077b5] group-hover:text-white transition-colors">
                  <FaLinkedinIn size={20} />
                </div>
                <div>
                  <p className="text-sm opacity-70">LinkedIn</p>
                  <p className="font-medium">/in/ruan-rubino</p>
                </div>
              </a>

              <a href="https://github.com/RuanRubino" target="blank" className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-(--border) group-hover:bg-[#24292e] group-hover:text-white transition-colors">
                  <FaGithub size={20} />
                </div>
                <div>
                  <p className="text-sm opacity-70">GitHub</p>
                  <p className="font-medium">/RuanRubino</p>
                </div>
              </a>
            </div>

            {/* Contact Form */}
            <div className="glass p-8 rounded-3xl border border-(--border) shadow-(--border)">
              {isSent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                    <Send size={16} />
                  </div>
                  <p className="text-sm font-medium">Mensagem enviada com sucesso! Entrarei em contato em breve.</p>
                </motion.div>
              )}
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Nome</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-(--background) border border-(--border) focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-(--background) border border-(--border) focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    placeholder="seu.email@exemplo.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Mensagem</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-(--background) border border-(--border) focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                    placeholder="Como posso te ajudar?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-(--color-primary-500)/50 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Send size={18} className={isLoading ? "animate-pulse" : ""} /> 
                  {isLoading ? "Enviando..." : "Enviar Mensagem"}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
