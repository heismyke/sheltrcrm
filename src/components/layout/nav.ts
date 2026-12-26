import {
  BedDouble,
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/reservations", label: "Reservations", icon: CalendarCheck },
  { href: "/rooms", label: "Rooms", icon: BedDouble },
  { href: "/guests", label: "Guests", icon: Users },
  { href: "/housekeeping", label: "Housekeeping", icon: Sparkles },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];
