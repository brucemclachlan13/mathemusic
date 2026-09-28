import { useTranslation } from '../../i18n/useTranslation';

interface StepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function Stepper({ label, value, min, max, onChange }: StepperProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-extrabold uppercase tracking-tight text-mm-ink">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={t.common.stepperDecrease(label)}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="flex h-11 w-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper text-xl font-extrabold text-mm-ink disabled:opacity-30"
        >
          −
        </button>
        <span className="w-8 text-center text-lg font-extrabold text-mm-ink">{value}</span>
        <button
          type="button"
          aria-label={t.common.stepperIncrease(label)}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="flex h-11 w-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper text-xl font-extrabold text-mm-ink disabled:opacity-30"
        >
          +
        </button>
      </div>
    </div>
  );
}
