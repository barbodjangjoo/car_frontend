import { type ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

export function FormLayout({ children }: { children: ReactNode }) {
  return (
    <div className="form-layout">
      <div>{children}</div>
      <aside className="form-aside">
        <img src="/dark-ribbon.jpg" alt="" />
        <div>
          <span className="eyebrow">TAKE CARE. GO FURTHER.</span>
          <h2>جزئیات مهم‌اند.</h2>
          <p>اطلاعات دقیق، شروع یک تجربهٔ بهتر برای نگهداری از خودروی توست.</p>
          <ShieldCheck size={28} />
          <small>این فرم نمایشی است؛ اطلاعاتی ارسال یا ذخیره نمی‌شود.</small>
        </div>
      </aside>
    </div>
  );
}
