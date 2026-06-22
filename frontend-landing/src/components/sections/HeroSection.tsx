"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(".hero-badge", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(".hero-title", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3")
        .fromTo(".hero-desc", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(".hero-cta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .fromTo(".hero-code", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.8 }, "-=0.5");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm text-[var(--accent)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            Backend Developer
          </div>

          <h1 className="hero-title text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Создаю <span className="gradient-text">надёжные</span>
            <br />
            backend-решения
          </h1>

          <p className="hero-desc text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-xl">
            Специализируюсь на разработке API, интеграции AI-инструментов и построении
            масштабируемой архитектуры. Python, FastAPI, TypeScript — мой стек.
          </p>

          <div className="hero-cta flex flex-wrap gap-4">
            <button onClick={scrollToContact} className="glow-button">
              <span>Обсудить проект</span>
            </button>
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-all duration-300"
            >
              Смотреть проекты
            </a>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div>
              <div className="text-2xl font-bold gradient-text">5+</div>
              <div className="text-sm text-[var(--text-muted)]">лет опыта</div>
            </div>
            <div className="w-px h-10 bg-[var(--border-subtle)]" />
            <div>
              <div className="text-2xl font-bold gradient-text">50+</div>
              <div className="text-sm text-[var(--text-muted)]">проектов</div>
            </div>
            <div className="w-px h-10 bg-[var(--border-subtle)]" />
            <div>
              <div className="text-2xl font-bold gradient-text">100%</div>
              <div className="text-sm text-[var(--text-muted)]">дедлайнов</div>
            </div>
          </div>
        </div>

        <div className="hero-code hidden lg:block">
          <div className="code-block relative">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 text-xs text-[var(--text-muted)]">main.py</span>
            </div>
            <pre className="font-mono text-sm leading-relaxed">
              <code>
                <span className="text-violet-400">from</span>{" "}
                <span className="text-sky-400">fastapi</span>{" "}
                <span className="text-violet-400">import</span>{" "}
                <span className="text-sky-400">FastAPI</span>
                {" "}
                <span className="text-violet-400">from</span>{" "}
                <span className="text-sky-400">openai</span>{" "}
                <span className="text-violet-400">import</span>{" "}
                <span className="text-sky-400">AsyncOpenAI</span>
                {" "}
                <span className="text-slate-500"># Инициализация приложения</span>
                {" "}
                <span className="text-sky-400">app</span>{" "}
                <span className="text-slate-400">=</span>{" "}
                <span className="text-sky-400">FastAPI</span>
                <span className="text-slate-400">(</span>
                {" "}
                {" "}
                <span className="text-emerald-400">title</span>
                <span className="text-slate-400">=</span>
                <span className="text-amber-400">&quot;Landing API&quot;</span>
                <span className="text-slate-400">,</span>
                {" "}
                {"    "}
                <span className="text-emerald-400">version</span>
                <span className="text-slate-400">=</span>
                <span className="text-amber-400">&quot;1.0.0&quot;</span>
                {" "}
                <span className="text-slate-400">)</span>
                {" "}
                <span className="text-violet-400">@app</span>
                <span className="text-slate-400">.</span>
                <span className="text-sky-400">post</span>
                <span className="text-slate-400">(</span>
                <span className="text-amber-400">&quot;/api/contact&quot;</span>
                <span className="text-slate-400">)</span>
                {" "}
                <span className="text-violet-400">async def</span>{" "}
                <span className="text-sky-400">contact</span>
                <span className="text-slate-400">(</span>
                <span className="text-sky-400">data</span>
                <span className="text-slate-400">:</span>{" "}
                <span className="text-sky-400">ContactRequest</span>
                <span className="text-slate-400">):</span>
                {" "}
                {" "}
                <span className="text-slate-500"># AI-анализ + email</span>
                {" "}
                {" "}
                <span className="text-violet-400">return</span>{" "}
                <span className="text-slate-400">{"{"}</span>
                <span className="text-emerald-400">success</span>
                <span className="text-slate-400">:</span>{" "}
                <span className="text-violet-400">True</span>
                <span className="text-slate-400">{"}"}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
