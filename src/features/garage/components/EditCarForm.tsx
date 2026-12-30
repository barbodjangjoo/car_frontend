import type { Car } from "../../../entities/car/types";
import { useState } from "react";
import { Check } from "lucide-react";
import { useCarDraft } from "../hooks/useCarDraft";
import { PageHeading } from "../../../shared/ui/PageHeading";
import { FormLayout } from "../../../shared/ui/FormLayout";
import { CarIdentityFields } from "./CarIdentityFields";
import { CarPersonalFields } from "./CarPersonalFields";
import { Button } from "../../../shared/ui/Button";
import { PreviewConfirmation } from "../../../shared/ui/PreviewConfirmation";

export function EditCarForm({ car }: { car: Car }) {
  const { draft, updateField } = useCarDraft(car);
  const [complete, setComplete] = useState(false);
  return (
    <>
      <PageHeading title="ویرایش مشخصات خودرو" description={car.name} />
      <FormLayout>
        <form
          className="surface form-card"
          onSubmit={(event) => {
            event.preventDefault();
            setComplete(true);
          }}
        >
          <h2>مشخصات خودرو</h2>
          <CarIdentityFields draft={draft} onChange={updateField} />
          <div className="edit-extra">
            <h2>مشخصات شخصی</h2>
            <CarPersonalFields draft={draft} onChange={updateField} />
          </div>
          <div className="form-actions">
            <Button type="submit">
              پیش‌نمایش ذخیره <Check size={18} />
            </Button>
            <Button secondary to={"/garage/" + car.id}>
              انصراف
            </Button>
          </div>
        </form>
      </FormLayout>
      {complete && (
        <PreviewConfirmation
          onClose={() => setComplete(false)}
          returnTo={"/garage/" + car.id}
        />
      )}
    </>
  );
}
