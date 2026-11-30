import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, AlertTriangle, RotateCcw, GraduationCap, DoorOpen, Info, Clock4 } from 'lucide-react';
import { bookings, rooms } from '@/data/mock';
import { checkAvailability, formatDuration, formatTime, nowMinutes, validateForm } from '@/utils/availability';
import type { AvailabilityResult } from '@/types';
import { RoomCard } from '@/components/RoomCard';
import { TimeSelect } from '@/components/TimeSelect';
import { ResultBadge } from '@/components/ResultBadge';

function App() {
  const [roomId, setRoomId] = useState<string>(rooms[0].id);
  const [start, setStart] = useState<number>(660);
  const [end, setEnd] = useState<number>(720);
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [nowSnapshot, setNowSnapshot] = useState<number>(() => nowMinutes());

  // Keep the displayed clock and start-time validation hint current.
  useEffect(() => {
    const timer = window.setInterval(() => setNowSnapshot(nowMinutes()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedRoom = useMemo(
    () => rooms.find((r) => r.id === roomId) ?? rooms[0],
    [roomId]
  );

  const roomBookings = useMemo(
    () => bookings.filter((b) => b.roomId === roomId),
    [roomId]
  );

  // Live, inline feedback shown immediately as the user edits the form.
  const liveStartHint =
    start === nowSnapshot
      ? 'Start time must be strictly after current time.'
      : start < nowSnapshot
        ? 'Start time must be in the future (after the current time).'
        : null;

  const duration = end - start;
  const isOverDuration = duration > 120;
  const isEndNotAfterStart = end <= start;
  const isStartNotInFuture = start <= nowSnapshot;
  const isSubmitDisabled = isStartNotInFuture || isOverDuration || isEndNotAfterStart;

  function handleCheck() {
    const validation = validateForm(start, end, nowMinutes());
    if (!validation.ok) {
      setErrors(validation.errors);
      setResult(null);
      return;
    }
    setErrors([]);
    setResult(checkAvailability(selectedRoom, bookings, start, end));
  }

  function handleReset() {
    setRoomId(rooms[0].id);
    setStart(660);
    setEnd(720);
    setErrors([]);
    setResult(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight text-slate-900 sm:text-xl">
              Smart Campus Room Availability
            </h1>
            <p className="text-xs text-slate-500">
              Current time: {formatTime(nowSnapshot)} · Bookings up to 120 minutes
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Room selection */}
          <section className="lg:col-span-2">
            <div className="mb-3 flex items-center gap-2">
              <DoorOpen className="h-4 w-4 text-sky-600" />
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                Select a room
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  selected={room.id === roomId}
                  onSelect={setRoomId}
                />
              ))}
            </div>
          </section>

          {/* Form + result */}
          <section className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-sky-600" />
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                  Check a time window
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TimeSelect
                  id="start-time"
                  label="Start time"
                  value={start}
                  onChange={setStart}
                />
                <TimeSelect
                  id="end-time"
                  label="End time"
                  value={end}
                  onChange={setEnd}
                />
              </div>

              {/* Live inline hint for the start time */}
              {liveStartHint && (
                <p
                  role="status"
                  className="mt-2 flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                >
                  <Clock4 className="h-3.5 w-3.5 shrink-0" />
                  {liveStartHint}
                </p>
              )}

              {/* Live duration indicator */}
              <p className="mt-2 text-xs text-slate-500">
                Duration: {formatDuration(Math.max(0, duration))}
                {isOverDuration && (
                  <span className="ml-1 font-semibold text-rose-600">
                    — over the 2-hour (120 min) limit
                  </span>
                )}
                {isEndNotAfterStart && (
                  <span className="ml-1 font-semibold text-rose-600">
                    — end must be after start
                  </span>
                )}
              </p>

              <div className="mt-2 flex items-center gap-2 rounded-lg bg-sky-50 p-2.5 text-xs text-sky-800">
                <Info className="h-4 w-4 shrink-0" />
                Times are in minutes from 00:00 to 24:00. Touching bookings
                (e.g. 10:00–11:00 then 11:00–12:00) are allowed. Max 120 minutes.
              </div>

              {/* Validation errors */}
              {errors.length > 0 && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-900">
                    <AlertTriangle className="h-4 w-4" />
                    Please fix the following
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-800">
                    {errors.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCheck}
                  disabled={isSubmitDisabled}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:hover:bg-slate-300"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Check availability
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>

              {/* Result */}
              <div className="mt-5">
                <ResultBadge result={result} />
              </div>
            </div>

            {/* Existing bookings for selected room */}
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-700">
                Existing bookings for {selectedRoom.name}
              </h3>
              {roomBookings.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">
                  No existing bookings. The room is open aside from any blocked slots.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {roomBookings.map((b) => (
                    <li
                      key={b.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                    >
                      <span className="text-sm font-medium text-slate-800">{b.title}</span>
                      <span className="text-xs text-slate-500">
                        {formatTime(b.start)}–{formatTime(b.end)} · {b.owner}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-slate-400 sm:px-6">
        Demo UI using fictional mock data. No live bookings are created.
      </footer>
    </div>
  );
}

export default App;
