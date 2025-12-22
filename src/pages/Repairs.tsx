import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Eye, MessageSquare, CheckCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

interface RepairTicket {
  id: string;
  customer: string;
  equipment: string;
  issue: string;
  priority: "low" | "medium" | "high";
  createdDate: string;
  estimatedCost: number;
  status: "open" | "in_progress" | "resolved" | "closed";
}

const tickets: RepairTicket[] = [
  { id: "REP-001", customer: "Michael Scott", equipment: "Canon EOS R5", issue: "Sensor cleaning required", priority: "low", createdDate: "2024-01-14", estimatedCost: 75, status: "open" },
  { id: "REP-002", customer: "Jim Halpert", equipment: "Sony 24-70mm GM", issue: "AF motor not responding", priority: "high", createdDate: "2024-01-13", estimatedCost: 350, status: "in_progress" },
  { id: "REP-003", customer: "Pam Beesly", equipment: "Nikon Z6 II", issue: "LCD screen cracked", priority: "medium", createdDate: "2024-01-12", estimatedCost: 280, status: "in_progress" },
  { id: "REP-004", customer: "Dwight Schrute", equipment: "DJI Mavic 3", issue: "Gimbal calibration issue", priority: "medium", createdDate: "2024-01-10", estimatedCost: 150, status: "resolved" },
  { id: "REP-005", customer: "Angela Martin", equipment: "Canon RF 85mm f/1.2", issue: "Aperture blade stuck", priority: "high", createdDate: "2024-01-09", estimatedCost: 420, status: "in_progress" },
  { id: "REP-006", customer: "Kevin Malone", equipment: "Godox AD400", issue: "Flash tube replacement", priority: "low", createdDate: "2024-01-08", estimatedCost: 95, status: "closed" },
];

const priorityStyles = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-warning/10 text-warning",
  high: "bg-destructive/10 text-destructive",
};

const columns = [
  {
    key: "id",
    title: "Ticket",
    className: "font-mono",
    render: (item: RepairTicket) => <span className="text-primary font-medium">{item.id}</span>,
  },
  {
    key: "customer",
    title: "Customer",
    render: (item: RepairTicket) => <span className="font-medium">{item.customer}</span>,
  },
  {
    key: "equipment",
    title: "Equipment",
    render: (item: RepairTicket) => (
      <div className="max-w-[180px]">
        <p className="font-medium truncate">{item.equipment}</p>
        <p className="text-xs text-muted-foreground truncate">{item.issue}</p>
      </div>
    ),
  },
  {
    key: "priority",
    title: "Priority",
    render: (item: RepairTicket) => (
      <Badge className={priorityStyles[item.priority]}>
        {item.priority}
      </Badge>
    ),
  },
  {
    key: "estimatedCost",
    title: "Est. Cost",
    render: (item: RepairTicket) => <span className="font-medium">${item.estimatedCost}</span>,
  },
  {
    key: "createdDate",
    title: "Created",
    render: (item: RepairTicket) => new Date(item.createdDate).toLocaleDateString(),
  },
  {
    key: "status",
    title: "Status",
    render: (item: RepairTicket) => <StatusBadge status={item.status} />,
  },
];

export default function Repairs() {
  const openCount = tickets.filter(t => t.status === "open").length;
  const inProgressCount = tickets.filter(t => t.status === "in_progress").length;
  const highPriorityCount = tickets.filter(t => t.priority === "high" && t.status !== "closed").length;

  return (
    <AdminLayout title="Repair Tickets" subtitle="CRM for equipment repair tracking">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
          <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
            <p className="text-sm text-warning">Open</p>
            <p className="text-2xl font-bold text-foreground">{openCount}</p>
          </div>
          <div className="p-4 rounded-lg bg-info/10 border border-info/20">
            <p className="text-sm text-info">In Progress</p>
            <p className="text-2xl font-bold text-foreground">{inProgressCount}</p>
          </div>
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
            <p className="text-sm text-destructive">High Priority</p>
            <p className="text-2xl font-bold text-foreground">{highPriorityCount}</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Ticket
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={tickets}
        searchPlaceholder="Search tickets..."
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
                <MessageSquare className="w-4 h-4" /> Add Note
              </DropdownMenuItem>
              {item.status !== "closed" && (
                <DropdownMenuItem className="gap-2 text-success">
                  <CheckCircle className="w-4 h-4" /> Mark Resolved
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    </AdminLayout>
  );
}
