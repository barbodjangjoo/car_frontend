import { useId, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export function LoginForm() {
  const inputId = useId();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1) {
      if (!/^09\d{9}$/.test(phone)) {
        setError("شمارهٔ همراه را با ۰۹ و ۱۱ رقم انگلیسی وارد کنید.");
        return;
      }
      setError("");
      setStep(2);
    } else {
      if (code.length !== 6) {
        setError("برای پیش‌نمایش، شش رقم دلخواه وارد کنید.");
        return;
      }
      navigate("/garage");
    }
  }
  return (
    <form onSubmit={submit}>
      <span className="eyebrow">شروع یک همراهی</span>
      <h2>{step === 1 ? "به خانهٔ خودت خوش اومدی." : "یک قدم تا گاراژت."}</h2>
      <p>
        {step === 1
          ? "شمارهٔ همراهت را وارد کن تا مسیر را شروع کنیم."
          : "این مرحله نمایشی است؛ پیامکی ارسال نشده است."}
      </p>
      <label className="field" htmlFor={inputId}>
        <span>{step === 1 ? "شمارهٔ همراه" : "کد تأیید نمونه"}</span>
        <input
          id={inputId}
          name={step === 1 ? "phone" : "otp"}
          autoComplete={step === 1 ? "tel" : "one-time-code"}
          inputMode="numeric"
          dir="ltr"
          type="text"
          maxLength={step === 1 ? 11 : 6}
          placeholder={step === 1 ? "09•• ••• ••••" : "— — — — — —"}
          value={step === 1 ? phone : code}
          onChange={(e) =>
            step === 1
              ? setPhone(e.target.value)
              : setCode(e.target.value.replace(/\D/g, ""))
          }
        />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="btn full" type="submit">
        {step === 1 ? "ادامه و مشاهدهٔ مرحلهٔ کد" : "ورود به گاراژ نمایشی"}{" "}
        <ArrowLeft size={18} />
      </button>
      {step === 2 && (
        <button
          className="text-link"
          type="button"
          onClick={() => {
            setStep(1);
            setError("");
          }}
        >
          ویرایش شمارهٔ همراه
        </button>
      )}
      <div className="login-note">
        <ShieldCheck size={19} />
        <span>
          نسخهٔ طراحی رابط کاربری
          <br />
          <small>ورود واقعی و تأیید هویت در مرحلهٔ بعد فعال می‌شود.</small>
        </span>
      </div>
    </form>
  );
}
