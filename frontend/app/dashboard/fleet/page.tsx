import { Badge, DataTable, PageHeader, StatRow } from "@/components/dashboard/PageShell";

const vehicles = [
  { id: "VAN-05", type: "Van", region: "Mumbai", odometer: "84,210 km", status: "On Trip" as const },
  { id: "TRK-12", type: "Truck", region: "Pune", odometer: "132,004 km", status: "Available" as const },
  { id: "MINI-08", type: "Mini Truck", region: "Nashik", odometer: "56,780 km", status: "Dispatched" as const },
  { id: "VAN-11", type: "Van", region: "Mumbai", odometer: "27,340 km", status: "In Shop" as const },
  { id: "TRK-03", type: "Truck", region: "Thane", odometer: "201,560 km", status: "Available" as const },
  { id: "MINI-14", type: "Mini Truck", region: "Pune", odometer: "9,870 km", status: "Retired" as const },
];

const toneMap = {
  "On Trip": "default",
  Available: "success",
  Dispatched: "default",
  "In Shop": "warning",
  Retired: "destructive",
} as const;

export default function FleetPage() {
  return (
    <div className="space-y-8 p-8 font-sans">
      <PageHeader title="Fleet" description="Every vehicle in the network, its region, and current status." />

      <StatRow
        stats={[
          { label: "Total Vehicles", value: "142", color: "border-primary" },
          { label: "Available", value: "42", color: "border-success" },
          { label: "In Maintenance", value: "05", color: "border-warning" },
          { label: "Retired", value: "03", color: "border-destructive" },
        ]}
      />

      <div>
        <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Vehicles</h2>
        <DataTable
          columns={["Vehicle", "Type", "Region", "Odometer", "Status"]}
          rows={vehicles.map((v) => [
            v.id,
            v.type,
            v.region,
            v.odometer,
            <Badge key={v.id} tone={toneMap[v.status]}>{v.status}</Badge>,
          ])}
        />
      </div>
    </div>
  );
}
