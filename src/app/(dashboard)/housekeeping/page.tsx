import { PageHeader } from "@/components/ui";
import { housekeeping } from "@/lib/data";
import { TaskBoard } from "./task-board";

export default function HousekeepingPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Operations"
        title="Housekeeping"
        description="Today's cleaning and maintenance board. Move tasks along as they're completed."
      />
      <TaskBoard initialTasks={housekeeping} />
    </div>
  );
}
