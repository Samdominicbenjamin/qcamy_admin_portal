import { Package, Calendar, Wrench, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

const actions = [
  { title: "Add Product", icon: Package, href: "/products/new" },
  { title: "New Rental", icon: Calendar, href: "/rentals/new" },
  { title: "Create Ticket", icon: Wrench, href: "/repairs/new" },
  { title: "Add Vendor", icon: UserPlus, href: "/vendors/new" },
];

export function QuickActions() {
  return (
    <div className="rounded-xl bg-card border border-border p-6 animate-slide-up" style={{ animationDelay: "300ms" }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Button
            key={action.title}
            variant="secondary"
            className="h-auto py-4 flex-col gap-2 hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all duration-200"
            asChild
          >
            <a href={action.href}>
              <action.icon className="w-5 h-5 text-primary" />
              <span className="text-sm">{action.title}</span>
            </a>
          </Button>
        ))}
      </div>
    </div>
  );
}
