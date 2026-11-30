import { Building2, Users, CheckCircle2, Ban } from 'lucide-react';
import type { Room } from '@/types';
import { formatTime } from '@/utils/availability';

interface RoomCardProps {
  room: Room;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function RoomCard({ room, selected, onSelect }: RoomCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(room.id)}
      className={`group w-full rounded-2xl border p-4 text-left transition-all ${
        selected
          ? 'border-sky-500 bg-sky-50 shadow-md ring-2 ring-sky-200'
          : 'border-slate-200 bg-white hover:border-sky-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-slate-900">{room.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" /> {room.building}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {room.capacity} seats
            </span>
          </div>
        </div>
        {selected ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-600" />
        ) : (
          <span className="h-5 w-5 shrink-0 rounded-full border border-slate-300" />
        )}
      </div>

      {room.blockedSlots.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {room.blockedSlots.map((slot) => (
            <span
              key={slot.reason}
              className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 ring-1 ring-amber-200"
            >
              <Ban className="h-3 w-3" />
              {slot.reason} {formatTime(slot.start)}–{formatTime(slot.end)}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
