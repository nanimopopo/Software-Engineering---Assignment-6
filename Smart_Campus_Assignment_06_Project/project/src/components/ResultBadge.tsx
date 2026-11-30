import { CheckCircle2, XCircle, CalendarX2, Clock3 } from 'lucide-react';
import type { AvailabilityResult } from '@/types';
import { formatTime } from '@/utils/availability';

interface ResultBadgeProps {
  result: AvailabilityResult | null;
}

export function ResultBadge({ result }: ResultBadgeProps) {
  if (!result) return null;

  if (result.available) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
        <div>
          <p className="text-sm font-semibold text-emerald-900">Available</p>
          <p className="mt-0.5 text-sm text-emerald-800">{result.reason}</p>
          <p className="mt-1 text-xs text-emerald-700">
            You can request this room for your selected time window.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
      <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-rose-900">Unavailable</p>
        <p className="mt-0.5 text-sm text-rose-800">{result.reason}</p>
        {result.conflicts.length > 1 && (
          <p className="mt-1 text-xs text-rose-700">
            {result.conflicts.length} conflicts found for this time window.
          </p>
        )}
        <ul className="mt-2 space-y-1">
          {result.conflicts.map((c, i) => (
            <li
              key={i}
              className="flex items-center gap-2 text-xs text-rose-700"
            >
              {c.kind === 'blocked' ? (
                <CalendarX2 className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Clock3 className="h-3.5 w-3.5 shrink-0" />
              )}
              <span className="truncate">
                {c.title} — {formatTime(c.start)}–{formatTime(c.end)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
