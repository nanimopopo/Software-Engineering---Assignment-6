export interface BlockedSlot {
  start: number;
  end: number;
  reason: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  features: string[];
  blockedSlots: BlockedSlot[];
}

export interface Booking {
  id: string;
  roomId: string;
  start: number;
  end: number;
  title: string;
  owner: string;
}

export interface Conflict {
  kind: 'blocked' | 'booking';
  title: string;
  start: number;
  end: number;
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

export interface AvailabilityResult {
  available: boolean;
  reason: string;
  conflicts: Conflict[];
}
