import { useState } from "react";
import { useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { cars } from "../../entities/car/fixtures";
import { EmptyState } from "../../shared/ui/EmptyState";
import { PageHeading } from "../../shared/ui/PageHeading";
import { FormLayout } from "../../shared/ui/FormLayout";
import { ServiceFields } from "./components/ServiceFields";
import { Button } from "../../shared/ui/Button";
import { PreviewConfirmation } from "../../shared/ui/PreviewConfirmation";

export function AddServicePage() {
  const { carId } = useParams();
  const car = cars.find((item) => item.id === carId);
  const [complete, setComplete] = useState(false);
  if (!car)
    return (
      <EmptyState title="خودرو پیدا نشد" text="برای ثبت سرویس، یک خودرو انتخاب کنید." />
    );
  return (
    <>
      <PageHeading
        title="ثبت سرویس جدید"
        description="هر مراقبت، یک قدم به عمر بیشتر خودرو."
      />
      <FormLayout>
        <form
          className="surface form-card"
          onSubmit={(event) => {
            event.preventDefault();
            setComplete(true);
          }}
        >
          <h2>جزئیات سرویس</h2>
          <ServiceFields car={car} />
          <div className="form-actions">
            <Button type="submit">
              پیش‌نمایش ثبت <Check size={18} />
            </Button>
            <Button secondary to={"/garage/" + car.id}>
              انصراف
            </Button>
          </div>
        </form>
      </FormLayout>
      {complete && (
        <PreviewConfirmation
          returnTo={"/garage/" + car.id}
          onClose={() => setComplete(false)}
        />
      )}
    </>
  );
}
