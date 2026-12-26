// Mock data. Swap these exports for API / database calls later.
import type { Guest, HousekeepingTask, Payment, Reservation, Room, RoomStatus, RoomType } from "./types";

export const hotel = {
  name: "Stay Grand",
  today: "2026-12-26",
  totalRooms: 48,
};

const roomTypes: { type: RoomType; beds: string; rate: number }[] = [
  { type: "Standard", beds: "1 Queen", rate: 140 },
  { type: "Deluxe", beds: "1 King", rate: 210 },
  { type: "Suite", beds: "1 King + Sofa", rate: 360 },
  { type: "Penthouse", beds: "2 King", rate: 780 },
];

const statusCycle: RoomStatus[] = [
  "occupied", "occupied", "available", "occupied", "reserved",
  "occupied", "cleaning", "occupied", "available", "maintenance",
  "occupied", "occupied",
];

const guestNames = [
  "Amelia Hart", "Lucas Moreau", "Sofia Rossi", "Noah Bennett", "Isla Fernández",
  "Ethan Clarke", "Mia Takahashi", "Oliver Grant", "Chloe Dubois", "Leo Andersson",
  "Ava Mitchell", "Henry Okafor", "Zara Khan", "Jack Whitmore", "Elena Petrova",
];

export const rooms: Room[] = Array.from({ length: hotel.totalRooms }, (_, i) => {
  const floor = Math.floor(i / 12) + 1;
  const spec = floor === 4 ? roomTypes[i % 12 < 4 ? 3 : 2] : roomTypes[(i % 12) % 3 === 0 ? 1 : i % 5 === 0 ? 2 : 0];
  const status = statusCycle[(i * 7) % statusCycle.length];
  return {
    number: `${floor}${String((i % 12) + 1).padStart(2, "0")}`,
    floor,
    ...spec,
    status,
    guest: status === "occupied" ? guestNames[i % guestNames.length] : undefined,
  };
});

export const reservations: Reservation[] = [
  { id: "RSV-2481", guest: "Amelia Hart", email: "amelia.hart@mail.com", room: "301", roomType: "Suite", checkIn: "2026-12-26", checkOut: "2026-12-29", nights: 3, guests: 2, amount: 1080, source: "Direct", status: "confirmed" },
  { id: "RSV-2480", guest: "Lucas Moreau", email: "lucas.m@mail.com", room: "204", roomType: "Deluxe", checkIn: "2026-12-26", checkOut: "2026-12-28", nights: 2, guests: 1, amount: 420, source: "Booking.com", status: "confirmed" },
  { id: "RSV-2479", guest: "Sofia Rossi", email: "sofia.rossi@mail.com", room: "401", roomType: "Penthouse", checkIn: "2026-12-26", checkOut: "2027-01-02", nights: 7, guests: 4, amount: 5460, source: "Direct", status: "checked-in" },
  { id: "RSV-2478", guest: "Noah Bennett", email: "noah.b@mail.com", room: "112", roomType: "Standard", checkIn: "2026-12-25", checkOut: "2026-12-27", nights: 2, guests: 2, amount: 280, source: "Expedia", status: "checked-in" },
  { id: "RSV-2477", guest: "Isla Fernández", email: "isla.f@mail.com", room: "305", roomType: "Suite", checkIn: "2026-12-27", checkOut: "2026-12-31", nights: 4, guests: 2, amount: 1440, source: "Airbnb", status: "pending" },
  { id: "RSV-2476", guest: "Ethan Clarke", email: "ethan.clarke@mail.com", room: "108", roomType: "Standard", checkIn: "2026-12-22", checkOut: "2026-12-26", nights: 4, guests: 1, amount: 560, source: "Direct", status: "checked-out" },
  { id: "RSV-2475", guest: "Mia Takahashi", email: "mia.t@mail.com", room: "210", roomType: "Deluxe", checkIn: "2026-12-26", checkOut: "2026-12-30", nights: 4, guests: 2, amount: 840, source: "Booking.com", status: "confirmed" },
  { id: "RSV-2474", guest: "Oliver Grant", email: "o.grant@mail.com", room: "402", roomType: "Penthouse", checkIn: "2026-12-30", checkOut: "2027-01-03", nights: 4, guests: 3, amount: 3120, source: "Direct", status: "confirmed" },
  { id: "RSV-2473", guest: "Chloe Dubois", email: "chloe.d@mail.com", room: "107", roomType: "Standard", checkIn: "2026-12-24", checkOut: "2026-12-26", nights: 2, guests: 2, amount: 280, source: "Walk-in", status: "checked-out" },
  { id: "RSV-2472", guest: "Leo Andersson", email: "leo.a@mail.com", room: "206", roomType: "Deluxe", checkIn: "2026-12-28", checkOut: "2026-12-29", nights: 1, guests: 1, amount: 210, source: "Expedia", status: "cancelled" },
  { id: "RSV-2471", guest: "Ava Mitchell", email: "ava.mitchell@mail.com", room: "309", roomType: "Suite", checkIn: "2026-12-23", checkOut: "2026-12-27", nights: 4, guests: 2, amount: 1440, source: "Direct", status: "checked-in" },
  { id: "RSV-2470", guest: "Henry Okafor", email: "h.okafor@mail.com", room: "115", roomType: "Standard", checkIn: "2026-12-29", checkOut: "2027-01-01", nights: 3, guests: 2, amount: 420, source: "Booking.com", status: "pending" },
];

export const guests: Guest[] = [
  { id: "G-1001", name: "Sofia Rossi", email: "sofia.rossi@mail.com", phone: "+39 333 420 1180", country: "Italy", stays: 14, totalSpent: 28400, lastStay: "2026-12-26", vip: true },
  { id: "G-1002", name: "Amelia Hart", email: "amelia.hart@mail.com", phone: "+44 7700 900 123", country: "United Kingdom", stays: 6, totalSpent: 7260, lastStay: "2026-12-26", vip: true },
  { id: "G-1003", name: "Lucas Moreau", email: "lucas.m@mail.com", phone: "+33 6 12 34 56 78", country: "France", stays: 3, totalSpent: 1890, lastStay: "2026-12-26", vip: false },
  { id: "G-1004", name: "Oliver Grant", email: "o.grant@mail.com", phone: "+1 415 555 0142", country: "United States", stays: 9, totalSpent: 18750, lastStay: "2026-10-12", vip: true },
  { id: "G-1005", name: "Mia Takahashi", email: "mia.t@mail.com", phone: "+81 90 1234 5678", country: "Japan", stays: 2, totalSpent: 1680, lastStay: "2026-12-26", vip: false },
  { id: "G-1006", name: "Noah Bennett", email: "noah.b@mail.com", phone: "+1 212 555 0199", country: "United States", stays: 4, totalSpent: 1320, lastStay: "2026-12-25", vip: false },
  { id: "G-1007", name: "Isla Fernández", email: "isla.f@mail.com", phone: "+34 612 345 678", country: "Spain", stays: 1, totalSpent: 0, lastStay: "2026-12-27", vip: false },
  { id: "G-1008", name: "Ava Mitchell", email: "ava.mitchell@mail.com", phone: "+61 412 345 678", country: "Australia", stays: 5, totalSpent: 6020, lastStay: "2026-12-23", vip: false },
  { id: "G-1009", name: "Henry Okafor", email: "h.okafor@mail.com", phone: "+234 803 123 4567", country: "Nigeria", stays: 2, totalSpent: 980, lastStay: "2026-08-04", vip: false },
  { id: "G-1010", name: "Elena Petrova", email: "elena.p@mail.com", phone: "+49 151 2345 6789", country: "Germany", stays: 11, totalSpent: 15300, lastStay: "2026-11-18", vip: true },
];

export const housekeeping: HousekeepingTask[] = [
  { id: "HK-1", room: "108", task: "Checkout clean", assignee: "Maria L.", priority: "high", status: "todo", due: "11:00" },
  { id: "HK-2", room: "107", task: "Checkout clean", assignee: "Maria L.", priority: "high", status: "in-progress", due: "11:30" },
  { id: "HK-3", room: "301", task: "Prepare for arrival", assignee: "James P.", priority: "high", status: "todo", due: "14:00" },
  { id: "HK-4", room: "204", task: "Turndown + amenities", assignee: "Ana R.", priority: "medium", status: "todo", due: "15:00" },
  { id: "HK-5", room: "110", task: "Replace AC filter", assignee: "Tom B. (Maint.)", priority: "medium", status: "in-progress", due: "13:00" },
  { id: "HK-6", room: "401", task: "Daily service", assignee: "James P.", priority: "low", status: "done", due: "10:00" },
  { id: "HK-7", room: "309", task: "Daily service", assignee: "Ana R.", priority: "low", status: "done", due: "10:30" },
  { id: "HK-8", room: "210", task: "Prepare for arrival", assignee: "Maria L.", priority: "medium", status: "todo", due: "14:00" },
  { id: "HK-9", room: "112", task: "Extra towels", assignee: "Ana R.", priority: "low", status: "done", due: "09:15" },
];

export const payments: Payment[] = [
  { invoice: "INV-5521", guest: "Sofia Rossi", reservation: "RSV-2479", amount: 5460, method: "Card", date: "2026-12-26", status: "paid" },
  { invoice: "INV-5520", guest: "Ethan Clarke", reservation: "RSV-2476", amount: 560, method: "Card", date: "2026-12-26", status: "paid" },
  { invoice: "INV-5519", guest: "Chloe Dubois", reservation: "RSV-2473", amount: 280, method: "Cash", date: "2026-12-26", status: "paid" },
  { invoice: "INV-5518", guest: "Amelia Hart", reservation: "RSV-2481", amount: 1080, method: "Bank transfer", date: "2026-12-25", status: "pending" },
  { invoice: "INV-5517", guest: "Lucas Moreau", reservation: "RSV-2480", amount: 420, method: "OTA", date: "2026-12-25", status: "pending" },
  { invoice: "INV-5516", guest: "Leo Andersson", reservation: "RSV-2472", amount: 210, method: "OTA", date: "2026-12-24", status: "refunded" },
  { invoice: "INV-5515", guest: "Ava Mitchell", reservation: "RSV-2471", amount: 1440, method: "Card", date: "2026-12-23", status: "paid" },
  { invoice: "INV-5514", guest: "Henry Okafor", reservation: "RSV-2398", amount: 640, method: "Bank transfer", date: "2026-12-10", status: "overdue" },
];

export const monthlyRevenue = [
  { month: "Jan", value: 98 }, { month: "Feb", value: 104 }, { month: "Mar", value: 121 },
  { month: "Apr", value: 132 }, { month: "May", value: 145 }, { month: "Jun", value: 168 },
  { month: "Jul", value: 184 }, { month: "Aug", value: 179 }, { month: "Sep", value: 151 },
  { month: "Oct", value: 139 }, { month: "Nov", value: 127 }, { month: "Dec", value: 162 },
]; // thousands USD

export const bookingSources = [
  { source: "Direct", share: 42 },
  { source: "Booking.com", share: 26 },
  { source: "Expedia", share: 17 },
  { source: "Airbnb", share: 10 },
  { source: "Walk-in", share: 5 },
];
