import { useEffect, useId, useMemo, useRef, useState } from "react";
import { catalogLabel } from "../lib/catalog";
import { rankBySearch } from "../lib/textMatch";
import type { CatalogCar } from "../api";

type CatalogSearchFieldProps = {
  catalog: CatalogCar[];
  value: string;
  onChange: (value: string) => void;
  onPick: (car: CatalogCar) => void;
  id?: string;
};

const SUGGESTION_LIMIT = 8;

export function CatalogSearchField({
  catalog,
  value,
  onChange,
  onPick,
  id,
}: CatalogSearchFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const catalogReady = catalog.length > 0;

  const suggestions = useMemo(() => {
    if (!catalogReady) {
      return [];
    }
    return rankBySearch(catalog, catalogLabel, value).slice(0, SUGGESTION_LIMIT);
  }, [catalog, catalogReady, value]);

  useEffect(() => {
    if (!open) {
      return;
    }
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  function applySuggestion(car: CatalogCar) {
    onPick(car);
    setOpen(false);
  }

  const showMenu = open && value.trim().length > 0;

  return (
    <div className="catalog-search" ref={rootRef}>
      <label className="select-field__label" htmlFor={fieldId}>
        جستجو در فهرست
      </label>
      <input
        id={fieldId}
        className="catalog-search__input"
        value={value}
        placeholder="شرکت یا مدل"
        autoComplete="off"
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && suggestions[0]) {
            event.preventDefault();
            applySuggestion(suggestions[0]);
          }
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
      />
      {showMenu ? (
        <ul className="select-field__menu catalog-search__menu" role="listbox">
          {!catalogReady ? (
            <li className="catalog-search__hint" role="presentation">
              در حال بارگذاری فهرست…
            </li>
          ) : suggestions.length === 0 ? (
            <li className="catalog-search__hint" role="presentation">
              موردی پیدا نشد
            </li>
          ) : (
            suggestions.map((car) => (
              <li key={car.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  className="select-field__option"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => applySuggestion(car)}
                >
                  <span>{catalogLabel(car)}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}