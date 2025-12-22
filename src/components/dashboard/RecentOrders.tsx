import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  date: string;
}

const orders: Order[] = [
  { id: "ORD-001", customer: "John Smith", product: "Canon EOS R5", amount: 3899, status: "processing", date: "2 min ago" },
  { id: "ORD-002", customer: "Sarah Wilson", product: "Sony A7 IV", amount: 2498, status: "shipped", date: "15 min ago" },
  { id: "ORD-003", customer: "Mike Johnson", product: "Sigma 35mm f/1.4", amount: 899, status: "pending", date: "1 hour ago" },
  { id: "ORD-004", customer: "Emily Brown", product: "DJI Ronin 4D", amount: 7299, status: "delivered", date: "2 hours ago" },
  { id: "ORD-005", customer: "Alex Turner", product: "Godox AD600", amount: 649, status: "processing", date: "3 hours ago" },
];

const statusStyles = {
  pending: "bg-warning/10 text-warning border-warning/20",
  processing: "bg-info/10 text-info border-info/20",
  shipped: "bg-primary/10 text-primary border-primary/20",
  delivered: "bg-success/10 text-success border-success/20",
};

export function RecentOrders() {
  return (
    <div className="rounded-xl bg-card border border-border p-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
        <a href="/orders" className="text-sm text-primary hover:underline">View all</a>
      </div>
      
      <div className="space-y-4">
        {orders.map((order, index) => (
          <div
            key={order.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-200"
            style={{ animationDelay: `${300 + index * 50}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <span className="text-xs font-mono text-muted-foreground">
                  {order.id.split("-")[1]}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{order.product}</p>
                <p className="text-sm text-muted-foreground">{order.customer}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-foreground">${order.amount.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">{order.date}</p>
              </div>
              <Badge className={cn("capitalize", statusStyles[order.status])}>
                {order.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
