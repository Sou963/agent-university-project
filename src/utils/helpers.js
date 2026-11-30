import clsx from "clsx";
import { formatDistanceToNowStrict, parseISO } from "date-fns";

// Convenience re-exports so consumers can import date helpers from either module.
export {
  formatDate,
  formatTime,
  formatDateTime,
  formatRelative,
  groupByDate,
} from "./formatDate";

export function cn(...inputs) {
  return clsx(inputs);
}

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

export function truncate(text = "", length = 60) {
  return text.length > length ? `${text.slice(0, length).trimEnd()}…` : text;
}

export function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");
}

export function formatBytes(bytes = 0) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export function debounce(fn, delay = 250) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for insecure contexts / older browsers.
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}

export function downloadText(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function safeJsonParse(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function relativeAge(value) {
  try {
    const date = value instanceof Date ? value : parseISO(value);
    return formatDistanceToNowStrict(date, { addSuffix: true });
  } catch {
    return "—";
  }
}

/** Normalises any thrown value into a readable, user-safe message. */
export function toErrorMessage(error, fallback = "Something went wrong.") {
  const data = error?.response?.data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  if (error?.message && !/network|timeout/i.test(error.message))
    return error.message;
  return fallback;
}

export function matchesSearch(item, query, fields = ["title", "content"]) {
  if (!query) return true;
  const q = query.toLowerCase().trim();
  return fields.some((field) =>
    String(item?.[field] ?? "")
      .toLowerCase()
      .includes(q)
  );
}
