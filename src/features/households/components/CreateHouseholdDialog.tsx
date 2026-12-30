import { Check } from "lucide-react";
import { Dialog } from "../../../shared/ui/Dialog";
import { TextField } from "../../../shared/ui/TextField";
import { Button } from "../../../shared/ui/Button";

export function CreateHouseholdDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog title="ساخت خانواده جدید" onClose={onClose}>
      <p>این فرم نمایشی است؛ خانواده‌ای ساخته نمی‌شود.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <TextField label="نام خانواده" placeholder="مثلاً خانواده رضایی" />
        <div className="modal-actions">
          <Button type="submit">
            تأیید نمایشی <Check size={17} />
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
