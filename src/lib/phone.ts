const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** هر رقم انگلیسی، فارسی یا عربی (برای تایپ در فیلد) */
export const PHONE_DIGIT_CLASS = "0-9۰-۹٠-٩";

/** ورودی در حین تایپ: فقط رقم فارسی/انگلیسی، حداکثر ۱۱ کاراکتر */
export const IRAN_MOBILE_INPUT_REGEX = new RegExp(`^[${PHONE_DIGIT_CLASS}]{0,11}$`);

/** بعد از تبدیل به انگلیسی — همان فرمت بکند */
export const IRAN_MOBILE_API_REGEX = /^09\d{9}$/;

function easternDigitToAscii(char: string): string | null {
  const persianIndex = PERSIAN_DIGITS.indexOf(char);
  if (persianIndex >= 0) {
    return String(persianIndex);
  }
  const arabicIndex = ARABIC_DIGITS.indexOf(char);
  if (arabicIndex >= 0) {
    return String(arabicIndex);
  }
  if (/^\d$/.test(char)) {
    return char;
  }
  return null;
}

/** رقم‌های فارسی/عربی/انگلیسی را به انگلیسی تبدیل می‌کند */
export function easternDigitsToAscii(value: string): string {
  let digits = "";
  for (const char of value) {
    const ascii = easternDigitToAscii(char);
    if (ascii) {
      digits += ascii;
    }
  }
  return digits;
}

export function normalizePhoneDigits(value: string): string {
  return easternDigitsToAscii(value).slice(0, 11);
}

export function toEnglishMobile(value: string): string {
  return normalizePhoneDigits(value);
}

export function isValidIranMobileInput(value: string): boolean {
  return IRAN_MOBILE_INPUT_REGEX.test(value);
}

export function isValidIranMobile(phone: string): boolean {
  return IRAN_MOBILE_API_REGEX.test(phone);
}

export function normalizeOtpCode(value: string): string {
  return normalizePhoneDigits(value).slice(0, 6);
}

/** تبدیل ارقام فارسی/عربی به انگلیسی — برای فیلدهای عددی فرم */
export function normalizeDigits(value: string, maxLength = 16): string {
  return easternDigitsToAscii(value).slice(0, maxLength);
}

export const NUMERIC_INPUT_REGEX = new RegExp(`^[${PHONE_DIGIT_CLASS}]*$`);