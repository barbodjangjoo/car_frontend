type PlateProps = {
  value: string;
};

function splitPlate(value: string) {
  const digits = value.replace(/[^\d۰-۹]/g, "");
  if (digits.length >= 7) {
    return {
      left: digits.slice(0, 2),
      letter: value.replace(/[\d۰-۹\s-]/g, "").slice(0, 1) || "ب",
      mid: digits.slice(2, 5),
      region: digits.slice(-2),
    };
  }
  return { left: "۱۲", letter: "ب", mid: "۳۴۵", region: "۶۷" };
}

export function Plate({ value }: PlateProps) {
  const parts = splitPlate(value);
  return (
    <div className="plate" aria-label={`پلاک ${value}`}>
      <div className="plate-band">
        <span>I.R.</span>
        <span>IRAN</span>
      </div>
      <div className="plate-main">
        <bdi>{parts.left}</bdi>
        <span>{parts.letter}</span>
        <bdi>{parts.mid}</bdi>
      </div>
      <div className="plate-region">
        <bdi>{parts.region}</bdi>
      </div>
    </div>
  );
}
