import { parsePlateNumber, plateRegionCode } from "../lib/plate";

type PlateProps = {
  value: string;
  serialNumber?: string | null;
};

export function Plate({ value, serialNumber }: PlateProps) {
  const parts = parsePlateNumber(value);
  const region = plateRegionCode(value, serialNumber);

  return (
    <div
      className="plate"
      aria-label={`پلاک ${value}${region ? ` ${region}` : ""}`}
    >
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
        <bdi>{region || "—"}</bdi>
      </div>
    </div>
  );
}