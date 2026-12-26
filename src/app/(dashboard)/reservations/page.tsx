import { CalendarCheck, Clock, DollarSign, Plus, XCircle } from "lucide-react";
import { Button, PageHeader, StatCard } from "@/components/ui";
import { reservations } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { ReservationsTable } from "./reservations-table";

export default function ReservationsPage() {
  const active = reservations.filter((r) => r.status !== "cancelled");
  const booked = active.reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Front office"
        title="Reservations"
        description="Every booking, from enquiry to checkout."
        actions={
          <Button>
            <Plus className="size-4" /> New reservation
          </Button>
        }
      />
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Active bookings" value={String(active.length)} icon={CalendarCheck} hint="this week" />
        <StatCard label="Pending" value={String(reservations.filter((r) => r.status === "pending").length)} icon={Clock} hint="awaiting confirmation" />
        <StatCard label="Booked revenue" value={formatCurrency(booked)} icon={DollarSign} change={12.4} hint="vs last week" />
        <StatCard label="Cancellations" value={String(reservations.filter((r) => r.status === "cancelled").length)} icon={XCircle} hint="last 7 days" />
      </section>
      <ReservationsTable reservations={reservations} />
    </div>
  );
}
