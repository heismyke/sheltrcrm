"use client";

import { useState } from "react";
import { Check, Clock } from "lucide-react";
import { Card, StatusBadge } from "@/components/ui";
import type { HousekeepingTask, TaskStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const columns: { status: TaskStatus; title: string }[] = [
  { status: "todo", title: "To do" },
  { status: "in-progress", title: "In progress" },
  { status: "done", title: "Done" },
];

const next: Record<TaskStatus, TaskStatus> = { todo: "in-progress", "in-progress": "done", done: "todo" };
const actionLabel: Record<TaskStatus, string> = { todo: "Start", "in-progress": "Mark done", done: "Reopen" };

export function TaskBoard({ initialTasks }: { initialTasks: HousekeepingTask[] }) {
  const [tasks, setTasks] = useState(initialTasks);

  const advance = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: next[t.status] } : t)));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {columns.map((col) => {
        const items = tasks.filter((t) => t.status === col.status);
        return (
          <div key={col.status} className="rounded-2xl bg-cream/70 p-3">
            <div className="flex items-center justify-between px-2 py-2">
              <h2 className="font-serif text-lg text-espresso">{col.title}</h2>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs text-cocoa">{items.length}</span>
            </div>
            <div className="mt-2 space-y-3">
              {items.map((t) => (
                <Card key={t.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs tracking-wide text-taupe uppercase">Room {t.room}</p>
                      <p className={cn("mt-0.5 font-medium text-espresso", t.status === "done" && "text-muted line-through")}>
                        {t.task}
                      </p>
                    </div>
                    <StatusBadge status={t.priority} />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" /> {t.due} · {t.assignee}
                    </span>
                    <button
                      onClick={() => advance(t.id)}
                      className="flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-cocoa hover:bg-cream"
                    >
                      {t.status === "in-progress" && <Check className="size-3" />}
                      {actionLabel[t.status]}
                    </button>
                  </div>
                </Card>
              ))}
              {items.length === 0 && <p className="px-2 py-6 text-center text-sm text-muted">Nothing here.</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
