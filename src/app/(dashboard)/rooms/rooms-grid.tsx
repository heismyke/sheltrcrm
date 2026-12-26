"use client";

import { useState } from "react";
import { BedDouble } from "lucide-react";
import { Card, FilterTabs, StatusBadge } from "@/components/ui";
import type { Room, RoomStatus } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

type Filter = "all" | RoomStatus;
const statuses: RoomStatus[] = ["available", "occupied", "reserved", "cleaning", "maintenance"];

export function RoomsGrid({ rooms }: { rooms: Room[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [floor, setFloor] = useState(0);

  const visible = rooms.filter((r) => (filter === "all" || r.status === filter) && (floor === 0 || r.floor === floor));

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all" as Filter, label: "All", count: rooms.length },
            ...statuses.map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1), count: rooms.filter((r) => r.status === s).length })),
          ]}
        />
        <select
          value={floor}
          onChange={(e) => setFloor(Number(e.target.value))}
          className="h-10 rounded-full border border-line bg-white px-4 text-sm text-espresso outline-none focus:border-taupe"
        >
          <option value={0}>All floors</option>
          {[1, 2, 3, 4].map((f) => (
            <option key={f} value={f}>
              Floor {f}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {visible.map((room) => (
          <Card
            key={room.number}
            className={cn("p-4 transition-shadow hover:shadow-md", room.status === "occupied" && "bg-cream/60")}
          >
            <div className="flex items-start justify-between">
              <span className="font-serif text-2xl text-espresso">{room.number}</span>
              <BedDouble className="size-4 text-taupe" strokeWidth={1.75} />
            </div>
            <p className="mt-1 text-sm text-cocoa">{room.type}</p>
            <p className="text-xs text-muted">
              {room.beds} · {formatCurrency(room.rate)}/n
            </p>
            <div className="mt-3">
              <StatusBadge status={room.status} />
            </div>
            {room.guest && <p className="mt-2 truncate text-xs text-muted">{room.guest}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}
