"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-muted)]">
          2026 DevPortfolio. Backend + AI Powered.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
            GitHub
          </a>
          <a href="#" className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
            Telegram
          </a>
          <a href="#" className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
