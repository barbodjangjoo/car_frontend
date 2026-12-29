import { type FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { requestOtp, verifyOtp } from "../api";
import { useAuth } from "../auth";
import loginBg from "../assets/login-bg.jpg";
import {
  IRAN_MOBILE_API_REGEX,
  isValidIranMobile,
  isValidIranMobileInput,
  normalizeOtpCode,
  normalizePhoneDigits,
  toEnglishMobile,
} from "../lib/phone";

export function Login() {
  const navigate = useNavigate();
  const { signedIn, login } = useAuth();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (signedIn) {
    return <Navigate to="/garage" replace />;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const normalizedPhone = toEnglishMobile(phone);
    const normalizedCode = normalizeOtpCode(code);
    if (step === "phone" && !isValidIranMobile(normalizedPhone)) {
      setError("شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود");
      return;
    }
    if (step === "code" && normalizedCode.length !== 6) {
      setError("کد تأیید باید ۶ رقم باشد");
      return;
    }
    setPending(true);
    try {
      if (step === "phone") {
        setPhone(normalizedPhone);
        const result = await requestOtp(normalizedPhone);
        setMessage(result.detail);
        setStep("code");
      } else {
        const result = await verifyOtp(normalizedPhone, normalizedCode);
        login(result.access, result.refresh, result.user);
        navigate("/garage");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود انجام نشد");
    } finally {
      setPending(false);
    }
  }

  const submitLabel =
    pending ? "در حال ارسال" : step === "phone" ? "دریافت کد" : "ورود";

  const caption =
    step === "phone"
      ? "شماره موبایل را وارد کنید تا کد تأیید برایتان بیاید"
      : "کد ارسال‌شده به موبایل را وارد کنید";

  return (
    <form className="auth-page" onSubmit={onSubmit}>
      <img
        className="auth-page__bg"
        src={loginBg}
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
      />
      <div className="auth-page__veil" aria-hidden="true" />

      <header className="auth-page__top">
        <Link to="/" className="auth-glass-pill" aria-label="بازگشت به خانه">
          <ChevronRight size={20} strokeWidth={2} aria-hidden />
        </Link>
      </header>

      <div className="auth-page__main">
        <div className="auth-center">
          {step === "phone" ? (
            <input
              id="phone"
              className="auth-input auth-input--hero"
              dir="ltr"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="09120000000"
              aria-label="شماره موبایل"
              title="۱۱ رقم با ۰۹ — فارسی یا انگلیسی"
              maxLength={11}
              value={phone}
              onChange={(event) => {
                const next = event.target.value;
                if (!isValidIranMobileInput(next)) {
                  return;
                }
                setPhone(normalizePhoneDigits(next));
              }}
              pattern={IRAN_MOBILE_API_REGEX.source}
              required
            />
          ) : (
            <input
              id="code"
              className="auth-input auth-input--hero"
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="کد تأیید"
              aria-label="کد تأیید"
              value={code}
              onChange={(event) => setCode(normalizeOtpCode(event.target.value))}
              required
            />
          )}
          <p className="auth-caption">{caption}</p>
          {message ? <p className="auth-caption auth-caption--hint">{message}</p> : null}
          {error ? <p className="auth-caption auth-caption--error">{error}</p> : null}
        </div>
      </div>

      <footer className="auth-page__dock">
        <button className="auth-dock-btn" type="submit" disabled={pending}>
          {submitLabel}
        </button>
      </footer>
    </form>
  );
}