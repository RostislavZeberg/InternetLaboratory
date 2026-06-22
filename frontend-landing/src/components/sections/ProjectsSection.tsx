"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "E-Commerce API",
    description: "Масштабируемый REST API для маркетплейса. Микросервисная архитектура, Redis кэширование, интеграция платёжных систем.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Docker"],
    link: "#",
    color: "from-sky-500 to-blue-600",
  },
  {
    id: 2,
    title: "AI Content Platform",
    description: "Платформа генерации контента с интеграцией OpenAI. Анализ тональности, автоматические ответы, классификация запросов.",
    tags: ["Python", "OpenAI", "React", "FastAPI"],
    link: "#",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: 3,
    title: "Real-time Analytics",
    description: "Система аналитики в реальном времени. WebSocket-соединения, агрегация данных, визуализация дашбордов.",
    tags: ["Django", "Celery", "WebSocket", "Chart.js"],
    link: "#",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: 4,
    title: "Landing API",
    description: "Backend-сервис для лендинга с AI-интеграцией. Анализ тональности, автоответы, rate limiting, логирование.",
    tags: ["FastAPI", "OpenAI", "SMTP", "JSON"],
    link: "#",
    color: "from-amber-500 to-orange-600",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title">Избранные проекты</h2>
          <p className="section-subtitle mx-auto">
            Реальные проекты с продакшен-архитектурой и современным стеком
          </p>
        </div>

        <div className="projects-grid grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card glass-card p-6 group cursor-pointer"
            >
              <div className={`h-1 w-20 rounded-full bg-gradient-to-r ${project.color} mb-6 group-hover:w-full transition-all duration-500`} />

              <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>

              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                className="inline-flex items-center gap-2 text-sm text-[var(--accent)] hover:gap-3 transition-all"
              >
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
