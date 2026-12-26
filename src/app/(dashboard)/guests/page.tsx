import { Crown, Repeat, UserPlus, Users } from "lucide-react";
import { Button, PageHeader, StatCard } from "@/components/ui";
import { guests } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { GuestsTable } from "./guests-table";

export default function GuestsPage() {
  const returning = guests.filter((g) => g.stays > 1).length;
  const avgValue = guests.reduce((sum, g) => sum + g.totalSpent, 0) / guests.length;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Relationships"
        title="Guests"
        description="Profiles, preferences and lifetime value."
        actions={
          <Button>
            <UserPlus className="size-4" /> Add guest
          </Button>
        }
      />
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total guests" value={String(guests.length)} icon={Users} change={8} hint="this quarter" />
        <StatCard label="VIP guests" value={String(guests.filter((g) => g.vip).length)} icon={Crown} hint="priority service" />
        <StatCard label="Return rate" value={`${Math.round((returning / guests.length) * 100)}%`} icon={Repeat} hint="stayed more than once" />
        <StatCard label="Avg. lifetime value" value={formatCurrency(avgValue)} icon={UserPlus} hint="per guest" />
      </section>
      <GuestsTable guests={guests} />
    </div>
  );
}
