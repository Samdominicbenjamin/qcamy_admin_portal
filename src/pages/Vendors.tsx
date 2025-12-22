import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Eye, Check, X, Mail } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Vendor {
  id: string;
  name: string;
  email: string;
  products: number;
  revenue: number;
  commission: number;
  joinDate: string;
  status: "active" | "pending" | "inactive";
}

const vendors: Vendor[] = [
  { id: "VND-001", name: "Canon Direct", email: "sales@canon.com", products: 45, revenue: 125000, commission: 8, joinDate: "2023-06-15", status: "active" },
  { id: "VND-002", name: "Sony Pro Shop", email: "pro@sony.com", products: 38, revenue: 98000, commission: 8, joinDate: "2023-07-20", status: "active" },
  { id: "VND-003", name: "ProGear Studios", email: "info@progear.com", products: 0, revenue: 0, commission: 10, joinDate: "2024-01-10", status: "pending" },
  { id: "VND-004", name: "Sigma USA", email: "vendor@sigma.com", products: 22, revenue: 45000, commission: 10, joinDate: "2023-08-05", status: "active" },
  { id: "VND-005", name: "DJI Official", email: "partner@dji.com", products: 15, revenue: 78000, commission: 7, joinDate: "2023-09-12", status: "active" },
  { id: "VND-006", name: "Godox Pro", email: "sales@godox.com", products: 28, revenue: 32000, commission: 12, joinDate: "2023-10-01", status: "active" },
  { id: "VND-007", name: "Vintage Lenses Co", email: "hello@vintage.com", products: 0, revenue: 0, commission: 15, joinDate: "2024-01-08", status: "pending" },
  { id: "VND-008", name: "Camera Warehouse", email: "support@cw.com", products: 120, revenue: 210000, commission: 6, joinDate: "2023-05-01", status: "active" },
];

const columns = [
  {
    key: "name",
    title: "Vendor",
    render: (item: Vendor) => (
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-primary/10 text-primary text-sm">
            {item.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-xs text-muted-foreground">{item.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "products",
    title: "Products",
    render: (item: Vendor) => item.products > 0 ? item.products : "-",
  },
  {
    key: "revenue",
    title: "Total Revenue",
    render: (item: Vendor) => (
      <span className="font-semibold">${item.revenue.toLocaleString()}</span>
    ),
  },
  {
    key: "commission",
    title: "Commission",
    render: (item: Vendor) => <span className="text-primary">{item.commission}%</span>,
  },
  {
    key: "joinDate",
    title: "Joined",
    render: (item: Vendor) => new Date(item.joinDate).toLocaleDateString(),
  },
  {
    key: "status",
    title: "Status",
    render: (item: Vendor) => <StatusBadge status={item.status} />,
  },
];

export default function Vendors() {
  const pendingCount = vendors.filter(v => v.status === "pending").length;
  const totalRevenue = vendors.reduce((sum, v) => sum + v.revenue, 0);
  const avgCommission = vendors.filter(v => v.status === "active")
    .reduce((sum, v, _, arr) => sum + v.commission / arr.length, 0);

  return (
    <AdminLayout title="Vendors" subtitle="Manage marketplace vendors and commissions">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
          <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
            <p className="text-sm text-warning">Pending Approval</p>
            <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
          </div>
          <div className="p-4 rounded-lg bg-success/10 border border-success/20">
            <p className="text-sm text-success">Total Revenue</p>
            <p className="text-2xl font-bold text-foreground">${(totalRevenue / 1000).toFixed(0)}K</p>
          </div>
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-primary">Avg Commission</p>
            <p className="text-2xl font-bold text-foreground">{avgCommission.toFixed(1)}%</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Vendor
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={vendors}
        searchPlaceholder="Search vendors..."
        actions={(item) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="gap-2">
                <Eye className="w-4 h-4" /> View Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <Mail className="w-4 h-4" /> Contact
              </DropdownMenuItem>
              {item.status === "pending" && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="gap-2 text-success">
                    <Check className="w-4 h-4" /> Approve
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-destructive">
                    <X className="w-4 h-4" /> Reject
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    </AdminLayout>
  );
}
