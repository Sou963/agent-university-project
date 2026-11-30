import {
  format,
  formatDistanceToNowStrict,
  isToday,
  isYesterday,
  parseISO,
} from "date-fns";

export function toDate(value) {
  if (!value) return new Date();
  return value instanceof Date ? value : parseISO(value);
}

export function formatDate(value, pattern = "MMM d, yyyy") {
  try {
    return format(toDate(value), pattern);
  } catch {
    return "—";
  }
}

export function formatTime(value) {
  try {
    return format(toDate(value), "h:mm a");
  } catch {
    return "";
  }
}

export function formatDateTime(value) {
  try {
    return format(toDate(value), "MMM d, yyyy · h:mm a");
  } catch {
    return "—";
  }
}

export function formatRelative(value) {
  try {
    const date = toDate(value);
    if (isToday(date)) return `Today, ${format(date, "h:mm a")}`;
    if (isYesterday(date)) return `Yesterday, ${format(date, "h:mm a")}`;
    return formatDistanceToNowStrict(date, { addSuffix: true });
  } catch {
    return "—";
  }
}

/**
 * Splits conversations into "Today", "Yesterday", "Previous 7 days" and
 * "Older" buckets for the history page.
 */
export function groupByDate(items = [], dateKey = "updatedAt") {
  const groups = [];
  const bucket = (label) => {
    let group = groups.find((g) => g.label === label);
    if (!group) {
      group = { label, items: [] };
      groups.push(group);
    }
    return group;
  };

  for (const item of items) {
    const date = toDate(item[dateKey]);
    if (isToday(date)) bucket("Today").items.push(item);
    else if (isYesterday(date)) bucket("Yesterday").items.push(item);
    else if (Date.now() - date.getTime() < 7 * 24 * 60 * 60 * 1000)
      bucket("Previous 7 days").items.push(item);
    else bucket("Older").items.push(item);
  }
  return groups;
}
