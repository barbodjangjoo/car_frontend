import { normalizeDigits } from "./phone";

export const PLATE_LETTERS = [
  "ب",
  "پ",
  "ت",
  "ث",
  "ج",
  "چ",
  "ح",
  "خ",
  "د",
  "ذ",
  "ر",
  "ز",
  "ژ",
  "س",
  "ش",
  "ص",
  "ض",
  "ط",
  "ظ",
  "ع",
  "غ",
  "ف",
  "ق",
  "ک",
  "گ",
  "ل",
  "م",
  "ن",
  "و",
  "ه",
  "ی",
] as const;

export type PlateParts = {
  two: string;
  letter: string;
  three: string;
  region: string;
};

export const EMPTY_PLATE: PlateParts = {
  two: "",
  letter: "",
  three: "",
  region: "",
};

export function normalizePlateDigits(value: string, max: number): string {
  return normalizeDigits(value, max);
}

export function normalizePlateLetter(value: string): string {
  const letter = value.replace(/[^\u0600-\u06FF]/g, "").slice(0, 1);
  if (!letter) {
    return "";
  }
  return PLATE_LETTERS.includes(letter as (typeof PLATE_LETTERS)[number])
    ? letter
    : "";
}

export function composePlateNumber(parts: PlateParts) {
  return `${parts.two}${parts.letter}${parts.three}${parts.region}`;
}

export function parsePlateNumber(plate_number: string): PlateParts {
  const compact = plate_number.replace(/[\s-]/g, "");
  const match = compact.match(/^(\d{2})([^\d])(\d{3})(\d{2})$/);
  if (match) {
    return {
      two: match[1],
      letter: match[2],
      three: match[3],
      region: match[4],
    };
  }
  const digits = normalizePlateDigits(compact, 8);
  const letters = compact.replace(/[\d۰-۹٠-٩\s-]/g, "");
  return {
    two: digits.slice(0, 2),
    letter: normalizePlateLetter(letters.slice(0, 1)),
    three: digits.slice(2, 5),
    region: digits.slice(5, 7),
  };
}

/** همان دو رقم ستون راست پلاک (در API: انتهای plate_number و serial_number). */
export function plateRegionCode(
  plate_number: string,
  serial_number?: string | null,
): string {
  const serial = serial_number?.trim() ?? "";
  if (serial) {
    return serial;
  }
  return parsePlateNumber(plate_number).region;
}

export function isPlateComplete(parts: PlateParts): boolean {
  return (
    parts.two.length === 2 &&
    parts.letter.length === 1 &&
    parts.three.length === 3 &&
    parts.region.length === 2
  );
}

export function platePartsToApi(parts: PlateParts) {
  return {
    plate_number: composePlateNumber(parts),
    serial_number: parts.region,
  };
}