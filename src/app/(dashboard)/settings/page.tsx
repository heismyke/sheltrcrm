import type { ReactNode } from "react";
import { Button, Card, CardHeader, PageHeader } from "@/components/ui";
import { hotel } from "@/lib/data";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm text-cocoa">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-espresso outline-none focus:border-taupe";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Account" title="Settings" description="Property details and front-desk preferences." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Property" subtitle="Shown on invoices and guest emails." />
          <form className="grid grid-cols-1 gap-4 px-5 pb-5 sm:grid-cols-2">
            <Field label="Hotel name">
              <input className={inputClass} defaultValue={hotel.name} />
            </Field>
            <Field label="Contact email">
              <input className={inputClass} type="email" defaultValue="frontdesk@staygrand.com" />
            </Field>
            <Field label="Phone">
              <input className={inputClass} defaultValue="+1 (305) 555 0110" />
            </Field>
            <Field label="Currency">
              <select className={inputClass} defaultValue="USD">
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
              </select>
            </Field>
            <Field label="Check-in time">
              <input className={inputClass} type="time" defaultValue="15:00" />
            </Field>
            <Field label="Check-out time">
              <input className={inputClass} type="time" defaultValue="11:00" />
            </Field>
            <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
              <Button type="reset" variant="secondary">
                Cancel
              </Button>
              <Button type="button">Save changes</Button>
            </div>
          </form>
        </Card>

        <Card>
          <CardHeader title="Notifications" />
          <ul className="space-y-4 px-5 pb-5">
            {[
              ["New reservations", true],
              ["Cancellations", true],
              ["Housekeeping updates", false],
              ["Daily revenue summary", true],
            ].map(([label, on]) => (
              <li key={label as string} className="flex items-center justify-between text-sm text-cocoa">
                {label}
                <input type="checkbox" defaultChecked={on as boolean} className="size-4 accent-espresso" />
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
