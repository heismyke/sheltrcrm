"use client";

import { useState } from "react";
import { Crown } from "lucide-react";
import { Avatar, Badge, Card, FilterTabs, SearchInput, Table } from "@/components/ui";
import type { Guest } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export function GuestsTable({ guests }: { guests: Guest[] }) {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<"all" | "vip" | "returning">("all");

  const q = query.toLowerCase();
  const rows = guests
    .filter((g) => (segment === "vip" ? g.vip : segment === "returning" ? g.stays > 1 : true))
    .filter((g) => g.name.toLowerCase().includes(q) || g.email.toLowerCase().includes(q) || g.country.toLowerCase().includes(q));

  return (
    <Card>
      <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          value={segment}
          onChange={setSegment}
          options={[
            { value: "all", label: "All guests", count: guests.length },
            { value: "vip", label: "VIP", count: guests.filter((g) => g.vip).length },
            { value: "returning", label: "Returning", count: guests.filter((g) => g.stays > 1).length },
          ]}
        />
        <SearchInput placeholder="Search name, email, country" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <Table head={["Guest", "Contact", "Country", "Stays", "Lifetime value", "Last stay"]}>
        {rows.map((g) => (
          <tr key={g.id} className="hover:bg-cream/50">
            <td className="px-5 py-3.5">
              <div className="flex items-center gap-3">
                <Avatar name={g.name} size="sm" />
                <div>
                  <p className="flex items-center gap-2 font-medium text-espresso">
                    {g.name}
                    {g.vip && (
                      <Badge tone="dark">
                        <Crown className="size-3" /> VIP
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-muted">{g.id}</p>
                </div>
              </div>
            </td>
            <td className="px-5 py-3.5 text-cocoa">
              {g.email}
              <p className="text-xs text-muted">{g.phone}</p>
            </td>
            <td className="px-5 py-3.5 text-cocoa">{g.country}</td>
            <td className="px-5 py-3.5 text-cocoa">{g.stays}</td>
            <td className="px-5 py-3.5 font-medium text-espresso">{formatCurrency(g.totalSpent)}</td>
            <td className="px-5 py-3.5 text-cocoa">{formatDate(g.lastStay)}</td>
          </tr>
        ))}
        {rows.length === 0 && (
          <tr>
            <td colSpan={6} className="px-5 py-12 text-center text-muted">
              No guests found.
            </td>
          </tr>
        )}
      </Table>
    </Card>
  );
}
