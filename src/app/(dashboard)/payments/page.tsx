import { AlertCircle, Download, Hourglass, RotateCcw, Wallet } from "lucide-react";
import { Avatar, Button, Card, CardHeader, PageHeader, StatCard, StatusBadge, Table } from "@/components/ui";
import { payments } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function PaymentsPage() {
  const total = (status: string) =>
    formatCurrency(payments.filter((p) => p.status === status).reduce((sum, p) => sum + p.amount, 0));

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Finance"
        title="Payments"
        description="Invoices, settlements and outstanding balances."
        actions={
          <Button variant="secondary">
            <Download className="size-4" /> Export CSV
          </Button>
        }
      />
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Collected" value={total("paid")} icon={Wallet} change={9.1} hint="this week" />
        <StatCard label="Pending" value={total("pending")} icon={Hourglass} hint="awaiting settlement" />
        <StatCard label="Overdue" value={total("overdue")} icon={AlertCircle} hint="needs follow-up" />
        <StatCard label="Refunded" value={total("refunded")} icon={RotateCcw} hint="this week" />
      </section>
      <Card>
        <CardHeader title="Transactions" subtitle={`${payments.length} invoices`} />
        <Table head={["Invoice", "Guest", "Reservation", "Method", "Date", "Amount", "Status"]}>
          {payments.map((p) => (
            <tr key={p.invoice} className="hover:bg-cream/50">
              <td className="px-5 py-3.5 font-medium text-espresso">{p.invoice}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar name={p.guest} size="sm" />
                  <span className="text-espresso">{p.guest}</span>
                </div>
              </td>
              <td className="px-5 py-3.5 text-cocoa">{p.reservation}</td>
              <td className="px-5 py-3.5 text-cocoa">{p.method}</td>
              <td className="px-5 py-3.5 text-cocoa">{formatDate(p.date)}</td>
              <td className="px-5 py-3.5 font-medium text-espresso">{formatCurrency(p.amount)}</td>
              <td className="px-5 py-3.5">
                <StatusBadge status={p.status} />
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
