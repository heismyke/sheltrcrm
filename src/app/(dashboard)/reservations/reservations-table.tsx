"use client";

import { useState } from "react";
import { Avatar, Card, FilterTabs, SearchInput, StatusBadge, Table } from "@/components/ui";
import type { Reservation, ReservationStatus } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

type Filter = "all" | ReservationStatus;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "checked-in", label: "Checked in" },
  { value: "pending", label: "Pending" },
  { value: "checked-out", label: "Checked out" },
  { value: "cancelled", label: "Cancelled" },
];

export function ReservationsTable({ reservations }: { reservations: Reservation[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const q = query.toLowerCase();
  const rows = reservations.filter(
    (r) =>
      (filter === "all" || r.status === filter) &&
      (r.guest.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.room.includes(q)),
  );

  return (
    <Card>
      <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={filters.map((f) => ({
            ...f,
            count: f.value === "all" ? reservations.length : reservations.filter((r) => r.status === f.value).length,
          }))}
        />
        <SearchInput placeholder="Search guest, ID or room" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <Table head={["Reservation", "Guest", "Room", "Stay", "Source", "Amount", "Status"]}>
        {rows.map((r) => (
          <tr key={r.id} className="hover:bg-cream/50">
            <td className="px-5 py-3.5 font-medium text-espresso">{r.id}</td>
            <td className="px-5 py-3.5">
              <div className="flex items-center gap-3">
                <Avatar name={r.guest} size="sm" />
                <div>
                  <p className="font-medium text-espresso">{r.guest}</p>
                  <p className="text-xs text-muted">{r.email}</p>
                </div>
              </div>
            </td>
            <td className="px-5 py-3.5 text-cocoa">
              {r.room}
              <p className="text-xs text-muted">{r.roomType}</p>
            </td>
            <td className="px-5 py-3.5 text-cocoa">
              {formatDate(r.checkIn)} – {formatDate(r.checkOut)}
              <p className="text-xs text-muted">
                {r.nights} nights · {r.guests} guests
              </p>
            </td>
            <td className="px-5 py-3.5 text-cocoa">{r.source}</td>
            <td className="px-5 py-3.5 font-medium text-espresso">{formatCurrency(r.amount)}</td>
            <td className="px-5 py-3.5">
              <StatusBadge status={r.status} />
            </td>
          </tr>
        ))}
        {rows.length === 0 && (
          <tr>
            <td colSpan={7} className="px-5 py-12 text-center text-muted">
              No reservations match your filters.
            </td>
          </tr>
        )}
      </Table>
    </Card>
  );
}
