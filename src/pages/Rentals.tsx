import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Eye, RotateCcw, AlertTriangle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";

interface Rental {
  id: string;
  customer: string;
  product: string;
  startDate: string;
  endDate: string;
  dailyRate: number;
  deposit: number;
  status: "rented" | "returned" | "overdue";
}

const rentals: Rental[] = [
  { id: "RNT-001", customer: "James Peterson", product: "Canon EOS R5 + RF 24-70mm", startDate: "2024-01-10", endDate: "2024-01-17", dailyRate: 185, deposit: 500, status: "rented" },
  { id: "RNT-002", customer: "Maria Garcia", product: "Sony A7 IV Body", startDate: "2024-01-12", endDate: "2024-01-15", dailyRate: 120, deposit: 400, status: "overdue" },
  { id: "RNT-003", customer: "Tom Williams", product: "DJI Ronin 4D", startDate: "2024-01-08", endDate: "2024-01-12", dailyRate: 200, deposit: 800, status: "returned" },
  { id: "RNT-004", customer: "Anna Lee", product: "Godox AD600 Kit", startDate: "2024-01-14", endDate: "2024-01-18", dailyRate: 65, deposit: 200, status: "rented" },
  { id: "RNT-005", customer: "Robert Chen", product: "Canon RF 70-200mm f/2.8", startDate: "2024-01-11", endDate: "2024-01-14", dailyRate: 75, deposit: 300, status: "returned" },
  { id: "RNT-006", customer: "Sophie Martin", product: "Nikon Z8 + 24-120mm", startDate: "2024-01-13", endDate: "2024-01-20", dailyRate: 195, deposit: 600, status: "rented" },
];

const columns = [
  {
    key: "id",
    title: "Rental ID",
    className: "font-mono",
    render: (item: Rental) => <span className="text-primary font-medium">{item.id}</span>,
  },
  {
    key: "customer",
    title: "Customer",
    render: (item: Rental) => <span className="font-medium">{item.customer}</span>,
  },
  {
    key: "product",
    title: "Equipment",
    render: (item: Rental) => (
      <div className="max-w-[200px]">
        <p className="font-medium truncate">{item.product}</p>
        <p className="text-xs text-muted-foreground">${item.dailyRate}/day</p>
      </div>
    ),
  },
  {
    key: "period",
    title: "Rental Period",
    render: (item: Rental) => (
      <div className="text-sm">
        <p>{new Date(item.startDate).toLocaleDateString()} -</p>
        <p>{new Date(item.endDate).toLocaleDateString()}</p>
      </div>
    ),
  },
  {
    key: "deposit",
    title: "Deposit",
    render: (item: Rental) => <span className="font-medium">${item.deposit}</span>,
  },
  {
    key: "status",
    title: "Status",
    render: (item: Rental) => <StatusBadge status={item.status} />,
  },
];

export default function Rentals() {
  const activeRentals = rentals.filter(r => r.status === "rented").length;
  const overdueRentals = rentals.filter(r => r.status === "overdue").length;
  const totalDeposits = rentals.filter(r => r.status === "rented" || r.status === "overdue")
    .reduce((sum, r) => sum + r.deposit, 0);

  return (
    <AdminLayout title="Rentals" subtitle="Manage equipment rentals and returns">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
          <div className="p-4 rounded-lg bg-info/10 border border-info/20">
            <p className="text-sm text-info">Active</p>
            <p className="text-2xl font-bold text-foreground">{activeRentals}</p>
          </div>
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
            <p className="text-sm text-destructive flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Overdue
            </p>
            <p className="text-2xl font-bold text-foreground">{overdueRentals}</p>
          </div>
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-primary">Deposits Held</p>
            <p className="text-2xl font-bold text-foreground">${totalDeposits.toLocaleString()}</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Rental
        </Button>
      </div>

      {/* Availability Overview */}
      <div className="rounded-xl bg-card border border-border p-6 mb-6">
        <h3 className="font-semibold mb-4">Equipment Availability This Week</h3>
        <div className="space-y-4">
          {["Canon EOS R5", "Sony A7 IV", "DJI Ronin 4D"].map((item, i) => (
            <div key={item} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{item}</span>
                <span className="text-muted-foreground">{[75, 60, 90][i]}% booked</span>
              </div>
              <Progress value={[75, 60, 90][i]} className="h-2" />
            </div>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={rentals}
        searchPlaceholder="Search rentals..."
        actions={(item) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="gap-2">
                <Eye className="w-4 h-4" /> View Details
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <RotateCcw className="w-4 h-4" /> Process Return
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    </AdminLayout>
  );
}
