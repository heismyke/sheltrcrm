import { BedDouble, CheckCircle2, Sparkles, Wrench } from "lucide-react";
import { PageHeader, StatCard } from "@/components/ui";
import { rooms } from "@/lib/data";
import { RoomsGrid } from "./rooms-grid";

export default function RoomsPage() {
  const count = (status: string) => String(rooms.filter((r) => r.status === status).length);

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Inventory" title="Rooms" description="Live status of every room in the property." />
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Occupied" value={count("occupied")} icon={BedDouble} hint={`of ${rooms.length} rooms`} />
        <StatCard label="Available" value={count("available")} icon={CheckCircle2} hint="ready to sell" />
        <StatCard label="Being cleaned" value={count("cleaning")} icon={Sparkles} hint="housekeeping" />
        <StatCard label="Out of order" value={count("maintenance")} icon={Wrench} hint="maintenance" />
      </section>
      <RoomsGrid rooms={rooms} />
    </div>
  );
}
