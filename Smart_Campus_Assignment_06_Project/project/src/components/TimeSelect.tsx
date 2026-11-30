import { Clock } from 'lucide-react';
import { formatTime } from '@/utils/availability';

interface TimeSelectProps {
  label: string;
  value: number;
  onChange: (minutes: number) => void;
  id: string;
}

const STEP = 30;

export function TimeSelect({ label, value, onChange, id }: TimeSelectProps) {
  const options: number[] = [];
  for (let m = 0; m <= 1440; m += STEP) options.push(m);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full appearance-none rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
        >
          {options.map((m) => (
            <option key={m} value={m}>
              {formatTime(m)}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">▾</span>
      </div>
    </div>
  );
}
