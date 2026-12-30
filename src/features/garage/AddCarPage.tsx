import { useState, type SubmitEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { useCarDraft } from "./hooks/useCarDraft";
import { PageHeading } from "../../shared/ui/PageHeading";
import { FormLayout } from "../../shared/ui/FormLayout";
import { CarIdentityFields } from "./components/CarIdentityFields";
import { CarPersonalFields } from "./components/CarPersonalFields";
import { Button } from "../../shared/ui/Button";
import { PreviewConfirmation } from "../../shared/ui/PreviewConfirmation";

export function AddCarPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [complete, setComplete] = useState(false);
  const { draft, updateField } = useCarDraft();
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) setStep(2);
    else setComplete(true);
  }
  return (
    <>
      <PageHeading
        title="یک همراه تازه برای گاراژ"
        description="جزئیات خودروی خود را وارد کنید."
      />
      <FormLayout>
        <form className="surface form-card" onSubmit={handleSubmit}>
          <div className="steps" aria-label="مراحل افزودن خودرو">
            <span
              className={step === 1 ? "current" : ""}
              aria-current={step === 1 ? "step" : undefined}
            >
              ۱ <b>انتخاب خودرو</b>
            </span>
            <i />
            <span
              className={step === 2 ? "current" : ""}
              aria-current={step === 2 ? "step" : undefined}
            >
              ۲ <b>مشخصات شخصی</b>
            </span>
          </div>
          <h2>{step === 1 ? "مشخصات خودرو" : "خودرو را به نام خودت کن"}</h2>
          {step === 1 ? (
            <CarIdentityFields draft={draft} onChange={updateField} />
          ) : (
            <CarPersonalFields draft={draft} onChange={updateField} />
          )}
          <div className="form-actions">
            <Button type="submit">
              {step === 1 ? "ادامه" : "پیش‌نمایش ثبت"} <ArrowLeft size={18} />
            </Button>
            {step === 2 ? (
              <Button secondary onClick={() => setStep(1)}>
                مرحلهٔ قبل
              </Button>
            ) : (
              <Button secondary to="/garage">
                انصراف
              </Button>
            )}
          </div>
        </form>
      </FormLayout>
      {complete && (
        <PreviewConfirmation onClose={() => setComplete(false)} returnTo="/garage" />
      )}
    </>
  );
}
