import type { AvailabilityResult, Booking, Conflict, Room, ValidationResult } from '@/types';

export function formatTime(min: number): string {
  const safe = Math.max(0, Math.min(1440, Math.round(min)));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function nowMinutes(date = new Date()): number {
  return date.getHours() * 60 + date.getMinutes();
}

function isIntegerMinutes(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= 1440;
}

export function validateForm(
  start: number,
  end: number,
  now: number
): ValidationResult {
  const errors: string[] = [];

  if (!isIntegerMinutes(start)) {
    errors.push('Start time must be a whole number of minutes between 0 and 1440.');
  }
  if (!isIntegerMinutes(end)) {
    errors.push('End time must be a whole number of minutes between 0 and 1440.');
  }
  if (errors.length > 0) return { ok: false, errors };

  if (end <= start) {
    errors.push('End time must be later than the start time.');
  }
  if (start <= now) {
    errors.push('Start time must be in the future (after the current time).');
  }
  const duration = end - start;
  if (duration > 120) {
    errors.push(
      `Booking length is ${formatDuration(duration)} — over the 2-hour (120 min) limit. Pick an earlier end time.`
    );
  }
  return { ok: errors.length === 0, errors };
}

export function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

// Two ranges overlap only when each starts strictly before the other ends.
// Touching endpoints (e.g. 600-660 and 660-720) are NOT an overlap and are allowed.
function rangesOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export function checkAvailability(
  room: Room,
  existing: Booking[],
  start: number,
  end: number
): AvailabilityResult {
  const conflicts: Conflict[] = [];

  for (const slot of room.blockedSlots) {
    if (rangesOverlap(start, end, slot.start, slot.end)) {
      conflicts.push({ kind: 'blocked', title: slot.reason, start: slot.start, end: slot.end });
    }
  }

  for (const b of existing) {
    if (b.roomId !== room.id) continue;
    if (rangesOverlap(start, end, b.start, b.end)) {
      conflicts.push({ kind: 'booking', title: b.title, start: b.start, end: b.end });
    }
  }

  if (conflicts.length > 0) {
    const first = conflicts[0];
    const label =
      first.kind === 'blocked'
        ? 'Room is blocked during this time'
        : 'Time slot overlaps an existing booking';
    return {
      available: false,
      reason: `${label}: ${first.title} (${formatTime(first.start)}–${formatTime(first.end)}).`,
      conflicts,
    };
  }

  return {
    available: true,
    reason: `${room.name} is available from ${formatTime(start)} to ${formatTime(end)}.`,
    conflicts: [],
  };
}
