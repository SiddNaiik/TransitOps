import { Badge, DataTable, PageHeader, StatRow } from "@/components/dashboard/PageShell";

const drivers = [
  { name: "Alex Menezes", license: "MH-14 2031", vehicle: "VAN-05", trips: 214, status: "On Duty" as const },
  { name: "John Fernandes", license: "MH-12 5502", vehicle: "TRK-12", trips: 189, status: "Off Duty" as const },
  { name: "Priya Nair", license: "MH-01 8890", vehicle: "MINI-08", trips: 302, status: "On Duty" as const },
  { name: "Rahul Sharma", license: "DL-08 4471", vehicle: "—", trips: 97, status: "Suspended" as const },
  { name: "Neha Singh", license: "KA-05 1123", vehicle: "TRK-03", trips: 156, status: "On Duty" as const },
];

const toneMap = {
  "On Duty": "success",
  "Off Duty": "muted",
  Suspended: "destructive",
} as const;

export default function DriversPage() {
  return (
    <div className="space-y-8 p-8 font-sans">
      <PageHeader title="Drivers" description="Roster, license status, and duty state for every driver." />

      <StatRow
        stats={[
          { label: "Total Drivers", value: "89", color: "border-primary" },
          { label: "On Duty", value: "26", color: "border-success" },
          { label: "Off Duty", value: "60", color: "border-primary" },
          { label: "Suspended", value: "03", color: "border-destructive" },
        ]}
      />

      <div>
        <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Roster</h2>
        <DataTable
          columns={["Driver", "License", "Assigned Vehicle", "Trips Completed", "Status"]}
          rows={drivers.map((d) => [
            d.name,
            d.license,
            d.vehicle,
            d.trips,
            <Badge key={d.name} tone={toneMap[d.status]}>{d.status}</Badge>,
          ])}
        />
      </div>
    </div>
  );
}
