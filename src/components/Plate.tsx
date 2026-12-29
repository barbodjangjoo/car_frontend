import { parsePlateNumber } from "../lib/plate";

type PlateProps = {
  value: string;
  serialNumber?: string | null;
};

export function Plate({ value, serialNumber }: PlateProps) {
  const parts = parsePlateNumber(value);
  const serial = serialNumber?.trim() ?? "";
  const hasSerial = serial.length > 0;

  return (
    <div
      className={`plate-frame${hasSerial ? " plate-frame--serial" : ""}`}
      aria-label={`پلاک ${value}${hasSerial ? ` سریال ${serial}` : ""}`}
    >
      <div className="plate">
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
      <div className="plate-serial" aria-hidden={!hasSerial}>
        <bdi>{hasSerial ? serial : "—"}</bdi>
      </div>
    </div>
  );
}