import { Smartphone, CircleHelp } from "lucide-react";
import { PageHeading } from "../../shared/ui/PageHeading";

export function InstallPage() {
  return (
    <>
      <PageHeading
        title="خانه خودرو، همیشه همراهت"
        description="یک راه کوتاه‌تر از صفحهٔ گوشی تا گاراژ شخصی‌ات."
      />
      <div className="install-grid">
        {[
          [
            "Android / Chrome",
            "در مرورگر کروم، منوی سه‌نقطه را باز کنید.",
            "گزینهٔ InstallPage app یا افزودن به صفحهٔ اصلی را انتخاب کنید.",
            "نصب را تأیید کنید.",
          ],
          [
            "iPhone / Safari",
            "سایت را در مرورگر سافاری باز کنید.",
            "دکمهٔ اشتراک‌گذاری و سپس Add to Home Screen را بزنید.",
            "با انتخاب Add، آیکون به گوشی اضافه می‌شود.",
          ],
        ].map(([title, ...steps]) => (
          <div className="surface" key={title}>
            <Smartphone size={34} />
            <h2 dir="ltr">{title}</h2>
            {steps.map((s, i) => (
              <p className="install-step" key={s}>
                <b>{i + 1}</b>
                {s}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className="note">
        <CircleHelp size={20} /> قابلیت نصب در نسخهٔ ساخته‌شده روی HTTPS یا localhost فعال
        است. این نسخه تنها رابط نمایشی را شامل می‌شود.
      </div>
    </>
  );
}
