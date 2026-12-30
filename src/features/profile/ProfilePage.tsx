import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Check, Smartphone } from "lucide-react";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Pill } from "../../shared/ui/Pill";
import { TextField } from "../../shared/ui/TextField";

export function ProfilePage() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <PageHeading title="حساب کاربری" description="این فضا، به نام توست." />
      <div className="profile-head surface">
        <span className="avatar large">آ</span>
        <div>
          <h2>آرش رضایی</h2>
          <p dir="ltr">0912 ••• •• 42</p>
        </div>
        <Pill>حساب نمونه</Pill>
      </div>
      <form
        className="surface form-card"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
      >
        <h2>اطلاعات شخصی</h2>
        <div className="form-grid">
          <TextField label="نام" defaultValue="آرش" />
          <TextField label="نام خانوادگی" defaultValue="رضایی" />
          <TextField label="شمارهٔ همراه" defaultValue="09120000000" type="tel" />
        </div>
        <div className="form-actions">
          <button className="btn" type="submit">
            ذخیرهٔ نمایشی <Check size={18} />
          </button>
          {saved && (
            <span className="green-text" role="status">
              پیش‌نمایش انجام شد؛ اطلاعاتی ذخیره نشد.
            </span>
          )}
        </div>
      </form>
      <div className="surface settings-list">
        <h2>ترجیحات</h2>
        <label>
          <div>
            <b>نمایش اعلان‌ها</b>
            <small>تنظیم نمایشی اعلان‌های برنامه</small>
          </div>
          <input className="switch" type="checkbox" defaultChecked />
        </label>
        <label>
          <div>
            <b>کاهش جلوه‌های حرکتی</b>
            <small>حرکت کمتر در صفحات و کارت‌ها</small>
          </div>
          <input
            className="switch"
            type="checkbox"
            defaultChecked={document.documentElement.classList.contains("reduce-motion")}
            onChange={(e) =>
              document.documentElement.classList.toggle("reduce-motion", e.target.checked)
            }
          />
        </label>
        <Link to="/install">
          <Smartphone /> نصب روی گوشی <ChevronLeft />
        </Link>
      </div>
    </>
  );
}
