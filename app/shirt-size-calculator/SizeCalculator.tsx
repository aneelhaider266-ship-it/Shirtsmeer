"use client";

import { useState } from "react";

type Unit = "in" | "cm";

const RANGES_IN: Record<string, { min: number; max: number; label: string }> = {
  neck: { min: 12, max: 22, label: "Neck" },
  sleeve: { min: 28, max: 38, label: "Sleeve" },
  chest: { min: 32, max: 62, label: "Chest" },
};

function toInches(value: number, unit: Unit): number {
  return unit === "cm" ? value / 2.54 : value;
}

function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

function formatSize(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function alphaSize(chestIn: number): { us: string; eu: string } | null {
  if (chestIn < 34) return null;
  if (chestIn < 37) return { us: "S", eu: "46" };
  if (chestIn < 41) return { us: "M", eu: "48" };
  if (chestIn < 45) return { us: "L", eu: "50" };
  if (chestIn < 49) return { us: "XL", eu: "52" };
  if (chestIn < 53) return { us: "2XL", eu: "54" };
  if (chestIn < 57) return { us: "3XL", eu: "56" };
  if (chestIn <= 62) return { us: "4XL", eu: "58" };
  return null;
}

export default function SizeCalculator() {
  const [unit, setUnit] = useState<Unit>("in");
  const [neck, setNeck] = useState("");
  const [sleeve, setSleeve] = useState("");
  const [chest, setChest] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    neckIn: number;
    sleeveIn: number;
    chestIn: number;
    alpha: { us: string; eu: string } | null;
  } | null>(null);

  function validateField(key: string, raw: string): string | null {
    const range = RANGES_IN[key];
    if (raw.trim() === "") return `${range.label} measurement is required.`;
    const value = Number(raw);
    if (!Number.isFinite(value)) return `${range.label} must be a number.`;
    const valueIn = toInches(value, unit);
    if (valueIn < range.min || valueIn > range.max) {
      const min = unit === "cm" ? Math.round(range.min * 2.54) : range.min;
      const max = unit === "cm" ? Math.round(range.max * 2.54) : range.max;
      return `${range.label} should be between ${min} and ${max} ${unit}.`;
    }
    return null;
  }

  function handleCalculate(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    for (const [key, raw] of [
      ["neck", neck],
      ["sleeve", sleeve],
      ["chest", chest],
    ] as const) {
      const error = validateField(key, raw);
      if (error) nextErrors[key] = error;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }
    const neckIn = roundToHalf(toInches(Number(neck), unit));
    const sleeveIn = roundToHalf(toInches(Number(sleeve), unit));
    const chestIn = toInches(Number(chest), unit);
    setResult({ neckIn, sleeveIn, chestIn, alpha: alphaSize(chestIn) });
  }

  function handleClear() {
    setNeck("");
    setSleeve("");
    setChest("");
    setErrors({});
    setResult(null);
  }

  function handleUnitChange(nextUnit: Unit) {
    setUnit(nextUnit);
    setErrors({});
    setResult(null);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600";

  const fields = [
    {
      key: "neck",
      label: "Neck",
      hint: "Measure around the neck, with two fingers between the tape and your neck.",
      value: neck,
      setter: setNeck,
    },
    {
      key: "sleeve",
      label: "Sleeve",
      hint: "Measure from the centre of the back of the neck to the wrist bone.",
      value: sleeve,
      setter: setSleeve,
    },
    {
      key: "chest",
      label: "Chest",
      hint: "Measure around the fullest part of the chest, with the tape level.",
      value: chest,
      setter: setChest,
    },
  ] as const;

  return (
    <section aria-label="Shirt size calculator" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-slate-900">Enter your measurements</h2>
        <div role="group" aria-label="Measurement unit" className="inline-flex rounded-lg border border-slate-300 overflow-hidden">
          {(["in", "cm"] as Unit[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleUnitChange(option)}
              aria-pressed={unit === option}
              className={`px-4 py-2 text-sm font-semibold transition-colors ${
                unit === option ? "bg-slate-900 text-white" : "bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {option === "in" ? "Inches" : "Centimetres"}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleCalculate} noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {fields.map((field) => (
            <div key={field.key}>
              <label htmlFor={`size-${field.key}`} className="block text-sm font-semibold text-slate-900 mb-1.5">
                {field.label} ({unit})
              </label>
              <input
                id={`size-${field.key}`}
                type="number"
                inputMode="decimal"
                step="0.1"
                min="0"
                value={field.value}
                onChange={(event) => field.setter(event.target.value)}
                aria-invalid={Boolean(errors[field.key])}
                aria-describedby={errors[field.key] ? `size-${field.key}-error` : `size-${field.key}-hint`}
                placeholder={unit === "in" ? "e.g. 16" : "e.g. 41"}
                className={inputClass}
              />
              <p id={`size-${field.key}-hint`} className="text-xs text-slate-500 leading-relaxed mt-1.5">
                {field.hint}
              </p>
              {errors[field.key] && (
                <p id={`size-${field.key}-error`} role="alert" className="text-sm font-medium text-red-700 mt-1.5">
                  {errors[field.key]}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
          >
            Calculate my size
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            Clear
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5 sm:p-6" aria-live="polite">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Your shirt size</h3>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Dress shirt size</dt>
              <dd className="text-2xl font-extrabold text-slate-900 mt-1">
                {formatSize(result.neckIn)} &times; {formatSize(result.sleeveIn)}
              </dd>
              <dd className="text-sm text-slate-600 mt-1">
                Neck &times; sleeve in inches (
                {formatSize(Math.round(result.neckIn * 2.54))} &times;{" "}
                {formatSize(Math.round(result.sleeveIn * 2.54))} cm)
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">US size</dt>
              <dd className="text-2xl font-extrabold text-slate-900 mt-1">
                {result.alpha ? result.alpha.us : "Check brand chart"}
              </dd>
              <dd className="text-sm text-slate-600 mt-1">
                Chest {formatSize(Math.round(result.chestIn * 10) / 10)} in (
                {formatSize(Math.round(result.chestIn * 2.54))} cm)
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">EU size</dt>
              <dd className="text-2xl font-extrabold text-slate-900 mt-1">
                {result.alpha ? result.alpha.eu : "Check brand chart"}
              </dd>
              <dd className="text-sm text-slate-600 mt-1">
                {result.alpha
                  ? "Based on your chest measurement."
                  : "Your chest is outside the standard range below, so check the brand size chart."}
              </dd>
            </div>
          </dl>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            Sizes vary between brands, so always check the brand&apos;s own size chart before
            ordering. Some brands run small — for example, Untuckit shirts fit smaller than
            traditional brands — so you may need to size up.
          </p>
        </div>
      )}
    </section>
  );
}
