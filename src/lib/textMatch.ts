const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizeSearch(text: string): string {
  let value = text.trim().toLowerCase();
  value = value.replace(/\u200c/g, "");
  value = value.replace(/ي/g, "ی").replace(/ك/g, "ک");
  value = value.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
  for (let index = 0; index < 10; index += 1) {
    const persian = PERSIAN_DIGITS[index];
    const arabic = ARABIC_DIGITS[index];
    value = value.replaceAll(persian, String(index)).replaceAll(arabic, String(index));
  }
  return value.replace(/\s+/g, " ");
}

function scoreToken(haystack: string, token: string): number | null {
  if (!token) {
    return 0;
  }
  if (haystack === token) {
    return 1200;
  }
  if (haystack.startsWith(token)) {
    return 1000 - (haystack.length - token.length);
  }
  const wordIndex = haystack
    .split(" ")
    .findIndex((part) => part.startsWith(token) || part.includes(token));
  if (wordIndex >= 0) {
    return 850 - wordIndex * 30 - haystack.indexOf(token);
  }
  const index = haystack.indexOf(token);
  if (index >= 0) {
    return 700 - index;
  }
  let tokenIndex = 0;
  let spread = 0;
  let first = -1;
  for (let i = 0; i < haystack.length && tokenIndex < token.length; i += 1) {
    if (haystack[i] === token[tokenIndex]) {
      if (first < 0) {
        first = i;
      }
      spread = i - first;
      tokenIndex += 1;
    }
  }
  if (tokenIndex === token.length) {
    return 420 - spread;
  }
  return null;
}

export function scoreSearchText(haystack: string, query: string): number | null {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) {
    return 0;
  }
  const normalizedHaystack = normalizeSearch(haystack);
  const tokens = normalizedQuery.split(" ").filter(Boolean);
  if (tokens.length === 0) {
    return 0;
  }
  let total = 0;
  for (const token of tokens) {
    const tokenScore = scoreToken(normalizedHaystack, token);
    if (tokenScore === null) {
      return null;
    }
    total += tokenScore;
  }
  return total;
}

export function rankBySearch<T>(
  items: T[],
  label: (item: T) => string,
  query: string,
): T[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return items;
  }
  return items
    .map((item) => ({
      item,
      score: scoreSearchText(label(item), trimmed),
    }))
    .filter((entry): entry is { item: T; score: number } => entry.score !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

export function uniqueRanked(values: string[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const value of values) {
    if (!value || seen.has(value)) {
      continue;
    }
    seen.add(value);
    ordered.push(value);
  }
  return ordered;
}