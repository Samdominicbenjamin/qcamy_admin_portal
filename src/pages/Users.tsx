import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Eye, Mail, Ban, Shield } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "vendor" | "photographer" | "admin";
  orders: number;
  rentals: number;
  totalSpent: number;
  joinDate: string;
  status: "active" | "inactive";
}

const users: User[] = [
  { id: "USR-001", name: "John Smith", email: "john@example.com", role: "customer", orders: 12, rentals: 5, totalSpent: 8500, joinDate: "2023-03-15", status: "active" },
  { id: "USR-002", name: "Sarah Wilson", email: "sarah@example.com", role: "photographer", orders: 8, rentals: 15, totalSpent: 4200, joinDate: "2023-05-20", status: "active" },
  { id: "USR-003", name: "Mike Johnson", email: "mike@vendor.com", role: "vendor", orders: 0, rentals: 0, totalSpent: 0, joinDate: "2023-06-10", status: "active" },
  { id: "USR-004", name: "Emily Brown", email: "emily@example.com", role: "customer", orders: 3, rentals: 2, totalSpent: 1800, joinDate: "2023-08-05", status: "active" },
  { id: "USR-005", name: "Alex Turner", email: "alex@photo.com", role: "photographer", orders: 5, rentals: 22, totalSpent: 3100, joinDate: "2023-09-12", status: "active" },
  { id: "USR-006", name: "Lisa Chen", email: "lisa@example.com", role: "customer", orders: 1, rentals: 0, totalSpent: 450, joinDate: "2024-01-02", status: "inactive" },
  { id: "USR-007", name: "Admin User", email: "admin@qcamy.com", role: "admin", orders: 0, rentals: 0, totalSpent: 0, joinDate: "2023-01-01", status: "active" },
  { id: "USR-008", name: "David Kim", email: "david@photo.com", role: "photographer", orders: 15, rentals: 8, totalSpent: 6700, joinDate: "2023-04-18", status: "active" },
];

const roleStyles = {
  customer: "bg-muted text-muted-foreground",
  vendor: "bg-primary/10 text-primary",
  photographer: "bg-info/10 text-info",
  admin: "bg-destructive/10 text-destructive",
};

const columns = [
  {
    key: "name",
    title: "User",
    render: (item: User) => (
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-secondary text-foreground text-sm">
            {item.name.split(" ").map(n => n[0]).join("")}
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
    key: "role",
    title: "Role",
    render: (item: User) => (
      <Badge className={roleStyles[item.role]}>
        {item.role}
      </Badge>
    ),
  },
  {
    key: "activity",
    title: "Activity",
    render: (item: User) => (
      <div className="text-sm">
        <p>{item.orders} orders</p>
        <p className="text-muted-foreground">{item.rentals} rentals</p>
      </div>
    ),
  },
  {
    key: "totalSpent",
    title: "Total Spent",
    render: (item: User) => (
      <span className="font-semibold">${item.totalSpent.toLocaleString()}</span>
    ),
  },
  {
    key: "joinDate",
    title: "Joined",
    render: (item: User) => new Date(item.joinDate).toLocaleDateString(),
  },
  {
    key: "status",
    title: "Status",
    render: (item: User) => <StatusBadge status={item.status} />,
  },
];

export default function Users() {
  const totalUsers = users.length;
  const photographers = users.filter(u => u.role === "photographer").length;
  const activeThisMonth = users.filter(u => {
    const joinDate = new Date(u.joinDate);
    const now = new Date();
    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
  }).length;

  return (
    <AdminLayout title="Users" subtitle="Manage platform users and roles">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-primary">Total Users</p>
            <p className="text-2xl font-bold text-foreground">{totalUsers}</p>
          </div>
          <div className="p-4 rounded-lg bg-info/10 border border-info/20">
            <p className="text-sm text-info">Photographers</p>
            <p className="text-2xl font-bold text-foreground">{photographers}</p>
          </div>
          <div className="p-4 rounded-lg bg-success/10 border border-success/20">
            <p className="text-sm text-success">New This Month</p>
            <p className="text-2xl font-bold text-foreground">{activeThisMonth}</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add User
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={users}
        searchPlaceholder="Search users..."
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
                <Mail className="w-4 h-4" /> Send Email
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <Shield className="w-4 h-4" /> Change Role
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 text-destructive">
                <Ban className="w-4 h-4" /> Suspend User
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    </AdminLayout>
  );
}
