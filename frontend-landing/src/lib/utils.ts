import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getSentimentColor(sentiment: string | null): string {
  switch (sentiment) {
    case "positive":
      return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    case "negative":
      return "text-rose-400 bg-rose-400/10 border-rose-400/20";
    case "neutral":
      return "text-amber-400 bg-amber-400/10 border-amber-400/20";
    default:
      return "text-slate-400 bg-slate-400/10 border-slate-400/20";
  }
}

export function getSentimentLabel(sentiment: string | null): string {
  switch (sentiment) {
    case "positive":
      return "Позитивная";
    case "negative":
      return "Негативная";
    case "neutral":
      return "Нейтральная";
    default:
      return "Не определена";
  }
}
