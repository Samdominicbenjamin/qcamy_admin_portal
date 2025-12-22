import { AdminLayout } from "@/components/layout/AdminLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { DollarSign, Package, ShoppingCart, Users, Calendar, Wrench } from "lucide-react";

const metrics = [
  { title: "Total Revenue", value: "$284,592", change: { value: 12.5, trend: "up" as const }, icon: DollarSign, iconColor: "text-success" },
  { title: "Active Products", value: "1,284", change: { value: 8.2, trend: "up" as const }, icon: Package, iconColor: "text-primary" },
  { title: "Pending Orders", value: "156", change: { value: 3.1, trend: "down" as const }, icon: ShoppingCart, iconColor: "text-info" },
  { title: "Active Rentals", value: "48", change: { value: 15.3, trend: "up" as const }, icon: Calendar, iconColor: "text-warning" },
  { title: "Open Repairs", value: "23", change: { value: 5.8, trend: "down" as const }, icon: Wrench, iconColor: "text-destructive" },
  { title: "Total Users", value: "8,429", change: { value: 22.4, trend: "up" as const }, icon: Users, iconColor: "text-primary" },
];

export default function Dashboard() {
  return (
    <AdminLayout title="Dashboard" subtitle="Welcome back, Admin">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.title} {...metric} delay={index * 50} />
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div className="space-y-6">
          <QuickActions />
          <ActivityFeed />
        </div>
      </div>

      {/* Recent Orders */}
      <RecentOrders />
    </AdminLayout>
  );
}
