import { useParams } from "react-router-dom";
import { cars } from "../../entities/car/fixtures";
import { EmptyState } from "../../shared/ui/EmptyState";
import { EditCarForm } from "./components/EditCarForm";
export function EditCarPage() {
  const { carId } = useParams();
  const car = cars.find((item) => item.id === carId);
  if (!car)
    return <EmptyState title="خودرو پیدا نشد" text="از گاراژ یک خودرو را انتخاب کنید." />;
  return <EditCarForm key={car.id} car={car} />;
}
