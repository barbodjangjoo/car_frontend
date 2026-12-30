import { PageHeading } from "../../shared/ui/PageHeading";
import { EmptyState } from "../../shared/ui/EmptyState";

export function NotificationsPage() {
  return (
    <>
      <PageHeading title="اعلان‌ها" description="خبرهای کوچک از دنیای گاراژت." />
      <EmptyState
        title="فعلاً خبری نیست"
        text="اعلان‌های خودرو و خانواده پس از اتصال سرویس‌ها اینجا نمایش داده می‌شوند."
      />
    </>
  );
}
