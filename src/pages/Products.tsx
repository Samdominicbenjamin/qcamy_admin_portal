import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Edit, Trash2, Eye } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rentalPrice: number;
  stock: number;
  vendor: string;
  status: "active" | "inactive" | "pending";
}

const products: Product[] = [
  { id: "PRD-001", name: "Canon EOS R5", category: "Cameras", price: 3899, rentalPrice: 150, stock: 12, vendor: "Canon Direct", status: "active" },
  { id: "PRD-002", name: "Sony A7 IV", category: "Cameras", price: 2498, rentalPrice: 120, stock: 8, vendor: "Sony Pro", status: "active" },
  { id: "PRD-003", name: "Sigma 35mm f/1.4 DG DN", category: "Lenses", price: 899, rentalPrice: 35, stock: 15, vendor: "Sigma USA", status: "active" },
  { id: "PRD-004", name: "DJI Ronin 4D", category: "Gimbals", price: 7299, rentalPrice: 200, stock: 3, vendor: "DJI Official", status: "pending" },
  { id: "PRD-005", name: "Godox AD600 Pro", category: "Lighting", price: 649, rentalPrice: 45, stock: 20, vendor: "Godox Pro", status: "active" },
  { id: "PRD-006", name: "Manfrotto 055", category: "Tripods", price: 299, rentalPrice: 15, stock: 25, vendor: "Manfrotto", status: "active" },
  { id: "PRD-007", name: "Nikon Z8", category: "Cameras", price: 3999, rentalPrice: 160, stock: 5, vendor: "Nikon Pro", status: "pending" },
  { id: "PRD-008", name: "Canon RF 70-200mm", category: "Lenses", price: 2799, rentalPrice: 75, stock: 10, vendor: "Canon Direct", status: "active" },
];

const columns = [
  {
    key: "id",
    title: "ID",
    className: "font-mono text-xs",
    render: (item: Product) => <span className="text-muted-foreground">{item.id}</span>,
  },
  {
    key: "name",
    title: "Product",
    render: (item: Product) => (
      <div>
        <p className="font-medium">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.category}</p>
      </div>
    ),
  },
  {
    key: "price",
    title: "Price",
    render: (item: Product) => (
      <div>
        <p className="font-medium">${item.price.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground">${item.rentalPrice}/day rental</p>
      </div>
    ),
  },
  {
    key: "stock",
    title: "Stock",
    render: (item: Product) => (
      <span className={item.stock < 5 ? "text-destructive font-medium" : ""}>
        {item.stock} units
      </span>
    ),
  },
  {
    key: "vendor",
    title: "Vendor",
  },
  {
    key: "status",
    title: "Status",
    render: (item: Product) => <StatusBadge status={item.status} />,
  },
];

export default function Products() {
  return (
    <AdminLayout title="Products" subtitle="Manage your product inventory">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-sm text-muted-foreground">
            {products.length} products in catalog
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={products}
        searchPlaceholder="Search products..."
        actions={(item) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="gap-2">
                <Eye className="w-4 h-4" /> View
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <Edit className="w-4 h-4" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 text-destructive">
                <Trash2 className="w-4 h-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    </AdminLayout>
  );
}
