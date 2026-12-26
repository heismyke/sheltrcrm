import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn, initials } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-line bg-white", className)} {...props} />;
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4">
      <div>
        <h2 className="font-serif text-lg text-espresso">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const buttonVariants = {
  primary: "bg-espresso text-white hover:bg-cocoa",
  secondary: "border border-line bg-white text-espresso hover:bg-cream",
  ghost: "text-cocoa hover:bg-cream",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: keyof typeof buttonVariants }) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors disabled:opacity-50",
        buttonVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

const tones = {
  neutral: "bg-cream text-cocoa",
  taupe: "bg-linen text-espresso",
  olive: "bg-olive/12 text-olive",
  amber: "bg-amber/14 text-amber",
  rose: "bg-rose/12 text-rose",
  dark: "bg-espresso text-white",
};

export type Tone = keyof typeof tones;

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize whitespace-nowrap",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

/** Maps any status string used across the app to a badge tone. */
const statusTone: Record<string, Tone> = {
  confirmed: "taupe",
  "checked-in": "olive",
  "checked-out": "neutral",
  pending: "amber",
  cancelled: "rose",
  available: "olive",
  occupied: "dark",
  reserved: "taupe",
  cleaning: "amber",
  maintenance: "rose",
  paid: "olive",
  refunded: "neutral",
  overdue: "rose",
  high: "rose",
  medium: "amber",
  low: "neutral",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge tone={statusTone[status] ?? "neutral"}>{status.replace("-", " ")}</Badge>;
}

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-linen font-medium text-cocoa",
        size === "sm" ? "size-8 text-xs" : "size-10 text-sm",
      )}
    >
      {initials(name)}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="text-xs font-medium tracking-[0.2em] text-taupe uppercase">{eyebrow}</p>}
        <h1 className="mt-1 font-serif text-3xl text-espresso sm:text-4xl">{title}</h1>
        {description && <p className="mt-1.5 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  hint,
}: {
  label: string;
  value: string;
  change?: number;
  icon: LucideIcon;
  hint?: string;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted sm:text-sm">{label}</p>
        <span className="flex size-9 items-center justify-center rounded-full bg-cream text-cocoa">
          <Icon className="size-4" strokeWidth={1.75} />
        </span>
      </div>
      <p className="mt-3 font-serif text-2xl text-espresso sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted">
        {change !== undefined && (
          <span className={cn("mr-1 font-medium", change >= 0 ? "text-olive" : "text-rose")}>
            {change >= 0 ? "▲" : "▼"} {Math.abs(change)}%
          </span>
        )}
        {hint}
      </p>
    </Card>
  );
}

export function SearchInput(props: ComponentProps<"input">) {
  return (
    <input
      type="search"
      className="h-10 w-full rounded-full border border-line bg-white px-4 text-sm text-espresso outline-none placeholder:text-muted focus:border-taupe sm:w-64"
      {...props}
    />
  );
}

/** Pill-style segmented filter. */
export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex gap-1 overflow-x-auto rounded-full bg-cream p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors",
            value === option.value ? "bg-white text-espresso shadow-sm" : "text-muted hover:text-espresso",
          )}
        >
          {option.label}
          {option.count !== undefined && <span className="ml-1.5 text-xs text-taupe">{option.count}</span>}
        </button>
      ))}
    </div>
  );
}

/** Scrollable table shell with consistent header styling. */
export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm [&_td]:whitespace-nowrap">
        <thead>
          <tr className="border-y border-line bg-cream/60 text-left text-xs tracking-wide text-muted uppercase">
            {head.map((h) => (
              <th key={h} className="px-5 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}
