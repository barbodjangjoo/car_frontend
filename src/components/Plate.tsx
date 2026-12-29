import { parsePlateNumber } from "../lib/plate";

type PlateProps = {
  value: string;
};

export function Plate({ value }: PlateProps) {
  const parts = parsePlateNumber(value);
  return (
    <div className="plate" aria-label={`پلاک ${value}`}>
      <div className="plate-band">
        <span>I.R.</span>
        <span>IRAN</span>
      </div>
      <div className="plate-main">
        <bdi>{parts.two || "—"}</bdi>
        <span>{parts.letter || "−"}</span>
        <bdi>{parts.three || "—"}</bdi>
      </div>
      <div className="plate-region">
        <bdi>{parts.region || "—"}</bdi>
      </div>
    </div>
  );
}