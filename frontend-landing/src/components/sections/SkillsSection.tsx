"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "Python", level: 95, category: "Backend" },
  { name: "FastAPI", level: 92, category: "Backend" },
  { name: "Django", level: 85, category: "Backend" },
  { name: "PostgreSQL", level: 88, category: "Database" },
  { name: "Redis", level: 80, category: "Database" },
  { name: "Docker", level: 85, category: "DevOps" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "React / Next.js", level: 88, category: "Frontend" },
  { name: "OpenAI API", level: 82, category: "AI" },
  { name: "Git / CI/CD", level: 90, category: "DevOps" },
];

const categories = ["Backend", "Frontend", "Database", "DevOps", "AI"];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".skill-bar").forEach((bar) => {
        const level = parseInt(bar.dataset.level || "0");
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: level + "%",
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      gsap.fromTo(
        ".skill-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".skills-grid",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="section-title">Навыки и технологии</h2>
          <p className="section-subtitle mx-auto">
            Стек, который я использую для создания надёжных и масштабируемых решений
          </p>
        </div>

        <div className="skills-grid grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card glass-card p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="tag">{skill.category}</span>
                  <span className="font-semibold text-[var(--text-primary)]">{skill.name}</span>
                </div>
                <span className="text-sm font-mono text-[var(--accent)]">{skill.level}%</span>
              </div>
              <div className="h-2 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
                <div
                  className="skill-bar h-full rounded-full bg-gradient-to-r from-sky-500 to-violet-500"
                  data-level={skill.level}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <span key={cat} className="tag px-4 py-2">
              {cat}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
