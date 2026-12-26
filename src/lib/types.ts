export type RoomType = "Standard" | "Deluxe" | "Suite" | "Penthouse";
export type RoomStatus = "available" | "occupied" | "reserved" | "cleaning" | "maintenance";

export interface Room {
  number: string;
  type: RoomType;
  floor: number;
  beds: string;
  rate: number;
  status: RoomStatus;
  guest?: string;
}

export type ReservationStatus = "confirmed" | "checked-in" | "checked-out" | "pending" | "cancelled";

export interface Reservation {
  id: string;
  guest: string;
  email: string;
  room: string;
  roomType: RoomType;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  amount: number;
  source: "Direct" | "Booking.com" | "Expedia" | "Airbnb" | "Walk-in";
  status: ReservationStatus;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  stays: number;
  totalSpent: number;
  lastStay: string;
  vip: boolean;
}

export type TaskStatus = "todo" | "in-progress" | "done";

export interface HousekeepingTask {
  id: string;
  room: string;
  task: string;
  assignee: string;
  priority: "low" | "medium" | "high";
  status: TaskStatus;
  due: string;
}

export interface Payment {
  invoice: string;
  guest: string;
  reservation: string;
  amount: number;
  method: "Card" | "Cash" | "Bank transfer" | "OTA";
  date: string;
  status: "paid" | "pending" | "refunded" | "overdue";
}
