import { type ClipboardEvent, useEffect, useId, useRef } from "react";
import { normalizeOtpCode } from "../lib/phone";

const OTP_LENGTH = 6;

type OtpCodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

function cellsFromValue(value: string) {
  const digits = normalizeOtpCode(value);
  return Array.from({ length: OTP_LENGTH }, (_, index) => digits[index] ?? "");
}

export function OtpCodeInput({ value, onChange, disabled = false }: OtpCodeInputProps) {
  const baseId = useId();
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const cells = cellsFromValue(value);

  useEffect(() => {
    if (!disabled) {
      refs.current[0]?.focus();
    }
  }, [disabled]);

  function commit(nextCells: string[]) {
    onChange(nextCells.join("").slice(0, OTP_LENGTH));
  }

  function focusIndex(index: number) {
    const field = refs.current[index];
    if (field) {
      field.focus();
      field.select();
    }
  }

  function onDigitChange(index: number, raw: string) {
    const digit = normalizeOtpCode(raw).slice(-1);
    const nextCells = [...cells];
    nextCells[index] = digit;
    commit(nextCells);
    if (digit && index < OTP_LENGTH - 1) {
      focusIndex(index + 1);
    }
  }

  function onKeyDown(index: number, key: string) {
    if (key !== "Backspace") {
      return;
    }
    if (cells[index]) {
      const nextCells = [...cells];
      nextCells[index] = "";
      commit(nextCells);
      return;
    }
    if (index > 0) {
      const nextCells = [...cells];
      nextCells[index - 1] = "";
      commit(nextCells);
      focusIndex(index - 1);
    }
  }

  function onPaste(event: ClipboardEvent) {
    event.preventDefault();
    const pasted = normalizeOtpCode(event.clipboardData.getData("text"));
    if (!pasted) {
      return;
    }
    onChange(pasted.slice(0, OTP_LENGTH));
    const focus = Math.min(pasted.length, OTP_LENGTH) - 1;
    if (focus >= 0) {
      focusIndex(focus);
    }
  }

  return (
    <div
      className="auth-otp"
      dir="ltr"
      role="group"
      aria-label="کد تأیید ۶ رقمی"
      onPaste={onPaste}
    >
      {cells.map((digit, index) => (
        <input
          key={index}
          ref={(node) => {
            refs.current[index] = node;
          }}
          id={index === 0 ? `${baseId}-otp` : undefined}
          className="auth-otp__cell"
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`رقم ${index + 1} از ۶`}
          maxLength={1}
          disabled={disabled}
          value={digit}
          onChange={(event) => onDigitChange(index, event.target.value)}
          onKeyDown={(event) => onKeyDown(index, event.key)}
          onFocus={(event) => event.target.select()}
        />
      ))}
    </div>
  );
}