import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, Truck, XCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Order {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
}

const orders: Order[] = [
  { id: "ORD-001", customer: "John Smith", email: "john@example.com", items: 2, total: 4798, date: "2024-01-15", status: "processing" },
  { id: "ORD-002", customer: "Sarah Wilson", email: "sarah@example.com", items: 1, total: 2498, date: "2024-01-15", status: "shipped" },
  { id: "ORD-003", customer: "Mike Johnson", email: "mike@example.com", items: 3, total: 1547, date: "2024-01-14", status: "pending" },
  { id: "ORD-004", customer: "Emily Brown", email: "emily@example.com", items: 1, total: 7299, date: "2024-01-14", status: "delivered" },
  { id: "ORD-005", customer: "Alex Turner", email: "alex@example.com", items: 2, total: 948, date: "2024-01-13", status: "processing" },
  { id: "ORD-006", customer: "Lisa Chen", email: "lisa@example.com", items: 4, total: 3245, date: "2024-01-13", status: "cancelled" },
  { id: "ORD-007", customer: "David Kim", email: "david@example.com", items: 1, total: 899, date: "2024-01-12", status: "delivered" },
  { id: "ORD-008", customer: "Rachel Green", email: "rachel@example.com", items: 2, total: 1598, date: "2024-01-12", status: "shipped" },
];

const columns = [
  {
    key: "id",
    title: "Order ID",
    className: "font-mono",
    render: (item: Order) => <span className="text-primary font-medium">{item.id}</span>,
  },
  {
    key: "customer",
    title: "Customer",
    render: (item: Order) => (
      <div>
        <p className="font-medium">{item.customer}</p>
        <p className="text-xs text-muted-foreground">{item.email}</p>
      </div>
    ),
  },
  {
    key: "items",
    title: "Items",
    render: (item: Order) => `${item.items} item${item.items > 1 ? "s" : ""}`,
  },
  {
    key: "total",
    title: "Total",
    render: (item: Order) => <span className="font-semibold">${item.total.toLocaleString()}</span>,
  },
  {
    key: "date",
    title: "Date",
    render: (item: Order) => new Date(item.date).toLocaleDateString(),
  },
  {
    key: "status",
    title: "Status",
    render: (item: Order) => <StatusBadge status={item.status} />,
  },
];

export default function Orders() {
  const stats = {
    pending: orders.filter(o => o.status === "pending").length,
    processing: orders.filter(o => o.status === "processing").length,
    shipped: orders.filter(o => o.status === "shipped").length,
  };

  return (
    <AdminLayout title="Orders" subtitle="Track and manage customer orders">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
          <p className="text-sm text-warning">Pending</p>
          <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
        </div>
        <div className="p-4 rounded-lg bg-info/10 border border-info/20">
          <p className="text-sm text-info">Processing</p>
          <p className="text-2xl font-bold text-foreground">{stats.processing}</p>
        </div>
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-sm text-primary">Shipped</p>
          <p className="text-2xl font-bold text-foreground">{stats.shipped}</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        searchPlaceholder="Search orders..."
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
                <Truck className="w-4 h-4" /> Update Status
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 text-destructive">
                <XCircle className="w-4 h-4" /> Cancel Order
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    </AdminLayout>
  );
}
