import { ArrowLeft, Check } from "lucide-react";
import { Dialog } from "./Dialog";
import { Button } from "./Button";

interface PreviewConfirmationProps {
  onClose: () => void;
  returnTo: string;
}
export function PreviewConfirmation({ onClose, returnTo }: PreviewConfirmationProps) {
  return (
    <Dialog title="پیش‌نمایش با موفقیت انجام شد" onClose={onClose}>
      <div className="success-icon">
        <Check />
      </div>
      <p>ظاهر مرحلهٔ ثبت را مشاهده کردید. اطلاعاتی ارسال یا ذخیره نشده است.</p>
      <Button to={returnTo}>
        بازگشت <ArrowLeft size={17} />
      </Button>
    </Dialog>
  );
}
