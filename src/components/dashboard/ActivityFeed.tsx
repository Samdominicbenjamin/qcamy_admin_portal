import { Package, ShoppingCart, Wrench, User, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "order" | "rental" | "repair" | "user" | "product";
  message: string;
  time: string;
}

const activities: Activity[] = [
  { id: "1", type: "order", message: "New order #ORD-156 placed by John Smith", time: "2 min ago" },
  { id: "2", type: "rental", message: "Rental return received for Canon 70-200mm", time: "15 min ago" },
  { id: "3", type: "repair", message: "Repair ticket #REP-089 marked as completed", time: "1 hour ago" },
  { id: "4", type: "user", message: "New vendor 'ProGear Studios' registered", time: "2 hours ago" },
  { id: "5", type: "product", message: "Sony A7R V added to inventory", time: "3 hours ago" },
];

const iconMap = {
  order: ShoppingCart,
  rental: Calendar,
  repair: Wrench,
  user: User,
  product: Package,
};

const colorMap = {
  order: "bg-success/10 text-success",
  rental: "bg-info/10 text-info",
  repair: "bg-warning/10 text-warning",
  user: "bg-primary/10 text-primary",
  product: "bg-muted text-muted-foreground",
};

export function ActivityFeed() {
  return (
    <div className="rounded-xl bg-card border border-border p-6 animate-slide-up" style={{ animationDelay: "400ms" }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
      
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = iconMap[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 animate-fade-in"
              style={{ animationDelay: `${500 + index * 100}ms` }}
            >
              <div className={cn("p-2 rounded-lg shrink-0", colorMap[activity.type])}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground line-clamp-2">{activity.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
