import Link from "next/link";
import { ArrowRight, BedDouble, DollarSign, LogIn, TrendingUp } from "lucide-react";
import { BarChart, DonutChart } from "@/components/charts";
import { Avatar, Card, CardHeader, PageHeader, StatCard, StatusBadge, Table } from "@/components/ui";
import { bookingSources, hotel, housekeeping, monthlyRevenue, reservations, rooms } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

const roomStatusColors = {
  occupied: "var(--espresso)",
  reserved: "var(--taupe)",
  available: "var(--sand)",
  cleaning: "var(--linen)",
  maintenance: "var(--rose)",
} as const;

export default function DashboardPage() {
  const occupied = rooms.filter((r) => r.status === "occupied").length;
  const occupancy = Math.round((occupied / rooms.length) * 100);
  const arrivals = reservations.filter((r) => r.checkIn === hotel.today && r.status !== "cancelled");
  const departures = reservations.filter((r) => r.checkOut === hotel.today);
  const openTasks = housekeeping.filter((t) => t.status !== "done");

  const roomSegments = (Object.keys(roomStatusColors) as (keyof typeof roomStatusColors)[]).map((status) => ({
    label: status,
    value: rooms.filter((r) => r.status === status).length,
    color: roomStatusColors[status],
  }));

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Saturday, 26 December"
        title="Good morning, Myke"
        description={`Here's how ${hotel.name} is doing today.`}
        actions={
          <Link
            href="/reservations"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-espresso px-4 text-sm font-medium text-white hover:bg-cocoa"
          >
            View reservations <ArrowRight className="size-4" />
          </Link>
        }
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Occupancy" value={`${occupancy}%`} change={4.2} hint="vs last week" icon={BedDouble} />
        <StatCard label="Arrivals today" value={String(arrivals.length)} hint={`${departures.length} departures`} icon={LogIn} />
        <StatCard label="Revenue (Dec)" value="$162k" change={27.6} hint="vs November" icon={DollarSign} />
        <StatCard label="ADR" value="$248" change={-1.8} hint="average daily rate" icon={TrendingUp} />
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Revenue" subtitle="Monthly room revenue, 2026 (USD)" />
          <div className="px-5 pb-5">
            <BarChart data={monthlyRevenue.map((m) => ({ label: m.month, value: m.value }))} highlight="Dec" />
          </div>
        </Card>

        <Card>
          <CardHeader title="Room status" subtitle={`${rooms.length} rooms across 4 floors`} />
          <div className="px-5 pb-5">
            <DonutChart segments={roomSegments} centerValue={`${occupancy}%`} centerLabel="occupied" />
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {roomSegments.map((s) => (
                <li key={s.label} className="flex items-center gap-2 capitalize text-cocoa">
                  <span className="size-2.5 rounded-full" style={{ background: s.color }} />
                  {s.label}
                  <span className="ml-auto font-medium text-espresso">{s.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader title="Today's arrivals" subtitle={`${arrivals.length} guests checking in`} />
          <ul className="divide-y divide-line px-5 pb-2">
            {arrivals.map((r) => (
              <li key={r.id} className="flex items-center gap-3 py-3">
                <Avatar name={r.guest} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-espresso">{r.guest}</p>
                  <p className="text-xs text-muted">
                    Room {r.room} · {r.roomType} · {r.nights}n
                  </p>
                </div>
                <StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Booking sources" subtitle="Share of reservations, last 30 days" />
          <ul className="space-y-4 px-5 pb-5">
            {bookingSources.map((s) => (
              <li key={s.source}>
                <div className="flex justify-between text-sm">
                  <span className="text-cocoa">{s.source}</span>
                  <span className="font-medium text-espresso">{s.share}%</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-cream">
                  <div className="h-full rounded-full bg-taupe" style={{ width: `${s.share}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader
            title="Housekeeping"
            subtitle={`${openTasks.length} open tasks`}
            action={
              <Link href="/housekeeping" className="text-sm text-taupe hover:text-espresso">
                View all
              </Link>
            }
          />
          <ul className="divide-y divide-line px-5 pb-2">
            {openTasks.slice(0, 5).map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-cream text-xs font-medium text-cocoa">
                  {t.room}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-espresso">{t.task}</p>
                  <p className="text-xs text-muted">
                    {t.assignee} · due {t.due}
                  </p>
                </div>
                <StatusBadge status={t.priority} />
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <Card>
        <CardHeader
          title="Recent reservations"
          action={
            <Link href="/reservations" className="text-sm text-taupe hover:text-espresso">
              View all
            </Link>
          }
        />
        <Table head={["Guest", "Room", "Check-in", "Check-out", "Amount", "Status"]}>
          {reservations.slice(0, 6).map((r) => (
            <tr key={r.id} className="hover:bg-cream/50">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar name={r.guest} size="sm" />
                  <div>
                    <p className="font-medium text-espresso">{r.guest}</p>
                    <p className="text-xs text-muted">{r.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5 text-cocoa">
                {r.room} <span className="text-muted">· {r.roomType}</span>
              </td>
              <td className="px-5 py-3.5 text-cocoa">{formatDate(r.checkIn)}</td>
              <td className="px-5 py-3.5 text-cocoa">{formatDate(r.checkOut)}</td>
              <td className="px-5 py-3.5 font-medium text-espresso">{formatCurrency(r.amount)}</td>
              <td className="px-5 py-3.5">
                <StatusBadge status={r.status} />
              </td>
            </tr>
          ))}
        </Table>
      </Card>

    </div>
  );
}
