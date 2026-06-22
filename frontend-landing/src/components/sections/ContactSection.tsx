"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContactForm } from "@/hooks/useContactForm";
import { getSentimentColor, getSentimentLabel } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { formData, errors, result, isSubmitting, handleChange, handleSubmit } = useContactForm();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-content",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".contact-content",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-16 contact-content">
          <h2 className="section-title">Связаться со мной</h2>
          <p className="section-subtitle mx-auto">
            Расскажите о проекте — я отвечу с анализом тональности и персонализированным предложением
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Форма */}
          <div className="contact-content glass-card p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Иван Петров"
                  className={`input-field ${errors.name ? "error" : ""}`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-[var(--error)]">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className={`input-field ${errors.phone ? "error" : ""}`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-sm text-[var(--error)]">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="ivan@example.com"
                  className={`input-field ${errors.email ? "error" : ""}`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-[var(--error)]">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  О проекте
                </label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => handleChange("comment", e.target.value)}
                  placeholder="Опишите ваш проект, бюджет и сроки..."
                  rows={4}
                  className={`input-field resize-none ${errors.comment ? "error" : ""}`}
                />
                {errors.comment && (
                  <p className="mt-1.5 text-sm text-[var(--error)]">{errors.comment}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="glow-button w-full"
              >
                <span>{isSubmitting ? "Отправка..." : "Отправить сообщение"}</span>
              </button>
            </form>

            {/* Результат */}
            {result && (
              <div
                className={`mt-6 p-4 rounded-xl border ${
                  result.success
                    ? "border-emerald-500/20 bg-emerald-500/10"
                    : "border-rose-500/20 bg-rose-500/10"
                } animate-slide-up`}
              >
                <p
                  className={`text-sm font-medium ${
                    result.success ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {result.message}
                </p>

                {result.success && result.ai_analysis && (
                  <div className="mt-3 pt-3 border-t border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-[var(--text-muted)]">AI-анализ:</span>
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${getSentimentColor(
                          result.ai_analysis
                        )}`}
                      >
                        {getSentimentLabel(result.ai_analysis)}
                      </span>
                    </div>
                    {result.ai_reply && (
                      <p className="text-sm text-[var(--text-secondary)] italic">
                        &quot;{result.ai_reply}&quot;
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Информация */}
          <div className="contact-content space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Что происходит после отправки?</h3>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
                  AI анализирует тональность вашего сообщения
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-violet-500/10 text-violet-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
                  Генерируется персонализированный автоответ
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
                  Отправляется email владельцу и копия вам
                </li>
              </ul>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Контакты</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <svg className="w-5 h-5 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  developer@example.com
                </div>
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <svg className="w-5 h-5 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Москва, Россия
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Статус API</h3>
              <div className="flex items-center gap-3">
                <span className="status-badge online">Работает</span>
                <span className="text-xs text-[var(--text-muted)]">FastAPI + OpenAI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
