"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog";
import type { Vehicle } from "@/components/dashboard/VehicleCard";
import { VehicleCard } from "@/components/dashboard/VehicleCard";
import { VehicleFormDialog } from "@/components/dashboard/VehicleFormDialog";
import {
  Badge,
  DataTable,
  EmptyState,
  PageHeader,
  StatRow,
  Toolbar,
  type BadgeTone,
  type ViewMode,
} from "@/components/dashboard/PageShell";
import { Button } from "@/components/ui/button";
import type { VehicleFormValues } from "@/lib/validators/vehicle";

const initialVehicles: Vehicle[] = [
  { id: "VAN-05", type: "Van", region: "Mumbai", odometer: "84,210 km", status: "On Trip" },
  { id: "TRK-12", type: "Truck", region: "Pune", odometer: "132,004 km", status: "Available" },
  { id: "MINI-08", type: "Mini Truck", region: "Nashik", odometer: "56,780 km", status: "Dispatched" },
  { id: "VAN-11", type: "Van", region: "Mumbai", odometer: "27,340 km", status: "In Shop" },
  { id: "TRK-03", type: "Truck", region: "Thane", odometer: "201,560 km", status: "Available" },
  { id: "MINI-14", type: "Mini Truck", region: "Pune", odometer: "9,870 km", status: "Retired" },
];

const toneMap: Record<Vehicle["status"], BadgeTone> = {
  "On Trip": "default",
  Available: "success",
  Dispatched: "default",
  "In Shop": "warning",
  Retired: "destructive",
};

const statusOptions = [
  { label: "All Statuses", value: "all" },
  { label: "Available", value: "Available" },
  { label: "On Trip", value: "On Trip" },
  { label: "Dispatched", value: "Dispatched" },
  { label: "In Shop", value: "In Shop" },
  { label: "Retired", value: "Retired" },
];

export default function FleetPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("table");

  const [formOpen, setFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | undefined>(undefined);
  const [deletingVehicle, setDeletingVehicle] = useState<Vehicle | undefined>(undefined);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      const matchesSearch =
        search.trim().length === 0 ||
        v.id.toLowerCase().includes(search.toLowerCase()) ||
        v.type.toLowerCase().includes(search.toLowerCase()) ||
        v.region.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || v.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [vehicles, search, statusFilter]);

  const counts = useMemo(
    () => ({
      total: vehicles.length,
      available: vehicles.filter((v) => v.status === "Available").length,
      inShop: vehicles.filter((v) => v.status === "In Shop").length,
      retired: vehicles.filter((v) => v.status === "Retired").length,
    }),
    [vehicles]
  );

  function handleAdd() {
    setEditingVehicle(undefined);
    setFormOpen(true);
  }

  function handleEdit(vehicle: Vehicle) {
    setEditingVehicle(vehicle);
    setFormOpen(true);
  }

  function handleSubmit(values: VehicleFormValues) {
    if (editingVehicle) {
      setVehicles((prev) => prev.map((v) => (v === editingVehicle ? { ...v, ...values } : v)));
    } else {
      setVehicles((prev) => [...prev, values]);
    }
  }

  function handleDelete() {
    if (!deletingVehicle) return;
    setVehicles((prev) => prev.filter((v) => v !== deletingVehicle));
  }

  return (
    <div className="space-y-8 p-8 font-sans">
      <PageHeader title="Fleet" description="Every vehicle in the network, its region, and current status." />

      <StatRow
        stats={[
          { label: "Total Vehicles", value: String(counts.total).padStart(3, "0"), color: "border-primary" },
          { label: "Available", value: String(counts.available).padStart(2, "0"), color: "border-success" },
          { label: "In Maintenance", value: String(counts.inShop).padStart(2, "0"), color: "border-warning" },
          { label: "Retired", value: String(counts.retired).padStart(2, "0"), color: "border-destructive" },
        ]}
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Vehicles</h2>
        </div>

        <Toolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search by ID, type, or region…"
          filters={[{ label: "Status", value: statusFilter, options: statusOptions, onChange: setStatusFilter }]}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          addLabel="Add Vehicle"
          onAdd={handleAdd}
        />

        {filteredVehicles.length === 0 ? (
          <EmptyState title="No vehicles found" description="Try a different search term or status filter." />
        ) : viewMode === "table" ? (
          <DataTable
            columns={["Vehicle", "Type", "Region", "Odometer", "Status", ""]}
            rows={filteredVehicles.map((v) => [
              v.id,
              v.type,
              v.region,
              v.odometer,
              <Badge key={`${v.id}-status`} tone={toneMap[v.status]}>
                {v.status}
              </Badge>,
              <div key={`${v.id}-actions`} className="flex items-center justify-end gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${v.id}`} onClick={() => handleEdit(v)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${v.id}`}
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => setDeletingVehicle(v)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>,
            ])}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onEdit={() => handleEdit(vehicle)}
                onDelete={() => setDeletingVehicle(vehicle)}
              />
            ))}
          </div>
        )}
      </div>

      <VehicleFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initialValues={editingVehicle}
      />

      <ConfirmDialog
        open={!!deletingVehicle}
        onClose={() => setDeletingVehicle(undefined)}
        onConfirm={handleDelete}
        title={`Remove ${deletingVehicle?.id ?? "vehicle"}?`}
        description="This will remove the vehicle from the fleet. This action cannot be undone."
      />
    </div>
  );
}
