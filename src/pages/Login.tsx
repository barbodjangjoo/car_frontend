import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { requestOtp, verifyOtp } from "../api";
import { useAuth } from "../auth";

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
    setPending(true);
    try {
      if (step === "phone") {
        const result = await requestOtp(phone);
        setMessage(result.detail);
        setStep("code");
      } else {
        const result = await verifyOtp(phone, code);
        login(result.access, result.refresh, result.user);
        navigate("/garage");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود انجام نشد");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>ورود</h1>
        <p className="lead">شماره موبایل را وارد کنید تا کد تأیید برایتان بیاید</p>
        {step === "phone" ? (
          <div className="field">
            <label htmlFor="phone">موبایل</label>
            <input
              id="phone"
              dir="ltr"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="09120000000"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>
        ) : (
          <div className="field">
            <label htmlFor="code">کد تأیید</label>
            <input
              id="code"
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              required
            />
          </div>
        )}
        {message ? <p className="hint">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-primary btn-block" type="submit" disabled={pending}>
          {pending ? "در حال ارسال" : step === "phone" ? "دریافت کد" : "ورود"}
        </button>
      </form>
    </main>
  );
}
