export function ServiceSummary() {
  return (
    <div className="service-summary surface">
      <div>
        <span className="eyebrow">هزینهٔ نگهداری · نمونه</span>
        <h2>
          ۹٬۱۰۰٬۰۰۰ <small>تومان</small>
        </h2>
        <p>مجموع سرویس‌های آذر ۱۴۰۵</p>
      </div>
      <div className="bar-chart" aria-label="نمودار نمایشی هزینه‌های شش ماه">
        {[35, 62, 43, 78, 50, 92].map((n, i) => (
          <div key={i}>
            <i style={{ height: n + "%" }} />
            <small>{["تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر"][i]}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
