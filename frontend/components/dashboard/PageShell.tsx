import type { ReactNode } from "react";

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-foreground">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function StatRow({
  stats,
}: {
  stats: { label: string; value: string; color?: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`flex flex-col justify-center border border-border border-l-4 ${stat.color ?? "border-primary"} bg-panel p-4`}
        >
          <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</p>
          <p className="text-3xl font-semibold text-foreground">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "success" | "warning" | "destructive" | "muted" }) {
  const tones: Record<string, string> = {
    default: "bg-primary/70 text-primary-foreground",
    success: "bg-success text-white",
    warning: "bg-warning text-black",
    destructive: "bg-destructive text-white",
    muted: "bg-panel-2 text-muted-foreground",
  };
  return (
    <span className={`inline-block rounded-md px-3 py-1 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-panel">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-subtle">
            {columns.map((col) => (
              <th key={col} className="px-4 py-3 font-medium">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm text-foreground">
          {rows.map((row, idx) => (
            <tr key={idx} className="border-b border-border last:border-none">
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className="px-4 py-4">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
