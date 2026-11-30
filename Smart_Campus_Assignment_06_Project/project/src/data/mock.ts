import type { Booking, Room } from '@/types';

// Fictional mock state only. Never mutated by the UI.
export const rooms: Room[] = [
  {
    id: 'r-101',
    name: 'Ada Lovelace Hall',
    building: 'Engineering Block',
    capacity: 24,
    features: ['Projector', 'Whiteboard', 'Power Outlets'],
    blockedSlots: [{ start: 1000, end: 1100, reason: 'Scheduled maintenance' }],
  },
  {
    id: 'r-102',
    name: 'Turing Lab',
    building: 'Engineering Block',
    capacity: 16,
    features: ['Lab Benches', 'AC', 'Ethernet'],
    blockedSlots: [{ start: 540, end: 600, reason: 'Deep cleaning' }],
  },
  {
    id: 'r-201',
    name: 'Curie Seminar Room',
    building: 'Science Wing',
    capacity: 12,
    features: ['Round Table', 'Video Call Kit'],
    blockedSlots: [],
  },
  {
    id: 'r-205',
    name: 'Da Vinci Studio',
    building: 'Design Center',
    capacity: 30,
    features: ['Smart Board', 'Surround Sound', 'Studio Lighting'],
    blockedSlots: [{ start: 900, end: 1020, reason: 'Equipment servicing' }],
  },
];

export const bookings: Booking[] = [
  { id: 'b-1', roomId: 'r-101', start: 600, end: 660, title: 'Math Study Group', owner: 'Prof. Hale' },
  { id: 'b-2', roomId: 'r-101', start: 720, end: 840, title: 'Faculty Review', owner: 'Dean Office' },
  { id: 'b-3', roomId: 'r-102', start: 780, end: 840, title: 'CS Workshop', owner: 'Prof. Okafor' },
  { id: 'b-4', roomId: 'r-201', start: 600, end: 720, title: 'Chemistry Prep', owner: 'Lab Asst. Rao' },
  { id: 'b-5', roomId: 'r-205', start: 660, end: 720, title: 'Design Critique', owner: 'Studio Lead' },
  { id: 'b-6', roomId: 'r-205', start: 1080, end: 1140, title: 'Film Screening', owner: 'Media Club' },
  { id: 'b-7', roomId: 'r-101', start: 1350, end: 1380, title: 'Late Review Session', owner: 'Prof. Hale' },
];
