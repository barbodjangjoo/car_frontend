import { type RefObject, useId, useRef } from "react";
import {
  EMPTY_PLATE,
  normalizePlateDigits,
  normalizePlateLetter,
  PLATE_LETTERS,
  type PlateParts,
} from "../lib/plate";

type PlateInputProps = {
  value: PlateParts;
  onChange: (parts: PlateParts) => void;
  disabled?: boolean;
};

function focusRef(ref: RefObject<HTMLInputElement | HTMLSelectElement | null>) {
  ref.current?.focus();
}

export function PlateInput({ value, onChange, disabled = false }: PlateInputProps) {
  const parts = { ...EMPTY_PLATE, ...value };
  const baseId = useId();
  const twoRef = useRef<HTMLInputElement>(null);
  const letterRef = useRef<HTMLSelectElement>(null);
  const threeRef = useRef<HTMLInputElement>(null);
  const regionRef = useRef<HTMLInputElement>(null);

  function patch(update: Partial<PlateParts>) {
    onChange({ ...parts, ...update });
  }

  return (
    <div className="plate-input">
      <p className="plate-input__label" id={`${baseId}-label`}>
        پلاک خودرو
      </p>
      <div
        className="plate plate-input__plate"
        dir="ltr"
        role="group"
        aria-labelledby={`${baseId}-label`}
      >
        <div className="plate-band" aria-hidden>
          <span>I.R.</span>
          <span>IRAN</span>
        </div>
        <div className="plate-main">
          <input
            ref={twoRef}
            className="plate-input__cell plate-input__cell--sm"
            inputMode="numeric"
            autoComplete="off"
            disabled={disabled}
            maxLength={2}
            placeholder="12"
            aria-label="دو رقم اول پلاک"
            value={parts.two}
            onChange={(event) => {
              const two = normalizePlateDigits(event.target.value, 2);
              patch({ two });
              if (two.length === 2) {
                focusRef(letterRef);
              }
            }}
          />
          <select
            ref={letterRef}
            className="plate-input__cell plate-input__cell--letter"
            disabled={disabled}
            aria-label="حرف پلاک"
            value={parts.letter}
            onChange={(event) => {
              const letter = normalizePlateLetter(event.target.value);
              patch({ letter });
              if (letter) {
                focusRef(threeRef);
              }
            }}
          >
            <option value="">−</option>
            {PLATE_LETTERS.map((letter) => (
              <option key={letter} value={letter}>
                {letter}
              </option>
            ))}
          </select>
          <input
            ref={threeRef}
            className="plate-input__cell plate-input__cell--md"
            inputMode="numeric"
            autoComplete="off"
            disabled={disabled}
            maxLength={3}
            placeholder="345"
            aria-label="سه رقم وسط پلاک"
            value={parts.three}
            onChange={(event) => {
              const three = normalizePlateDigits(event.target.value, 3);
              patch({ three });
              if (three.length === 3) {
                focusRef(regionRef);
              }
            }}
          />
        </div>
        <div className="plate-region">
          <input
            ref={regionRef}
            className="plate-input__cell plate-input__cell--sm"
            inputMode="numeric"
            autoComplete="off"
            disabled={disabled}
            maxLength={2}
            placeholder="67"
            aria-label="کد استان پلاک"
            value={parts.region}
            onChange={(event) => {
              const region = normalizePlateDigits(event.target.value, 2);
              patch({ region });
            }}
          />
        </div>
      </div>
    </div>
  );
}

export { EMPTY_PLATE };