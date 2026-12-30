import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, Check } from "lucide-react";
import { PageHeading } from "../../shared/ui/PageHeading";
import { Pill } from "../../shared/ui/Pill";
import { Button } from "../../shared/ui/Button";

export function InvitePage() {
  const [accepted, setAccepted] = useState(false);
  return (
    <>
      <PageHeading
        title="یک دعوت برای همراهی"
        description="به گاراژ خانوادگی خوش آمدید."
      />
      <div className="invite-card surface">
        <Users size={48} />
        <Pill>دعوت‌نامهٔ نمونه</Pill>
        <h2>خانواده رضایی</h2>
        <p>آرش از شما دعوت کرده است تا به گاراژ خانواده بپیوندید.</p>
        <div className="invite-stats">
          <span>۴ عضو</span>
          <span>۳ خودرو</span>
        </div>
        <Button onClick={() => setAccepted(true)}>
          {accepted ? "پیش‌نمایش پذیرش انجام شد" : "پیوستن به خانواده"}{" "}
          <Check size={18} />
        </Button>
        <Link to="/household">بازگشت</Link>
        <small>در این نسخه عضویتی ایجاد نمی‌شود.</small>
      </div>
    </>
  );
}
