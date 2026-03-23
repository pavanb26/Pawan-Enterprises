import { Link } from "react-router-dom";
import { Package, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  benefits: string[];
  packSize: string;
  category: string;
  image: string;
}

const ProductCard = ({ product }: { product: Product }) => (
  <div className="group overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-elevated">
    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
      <img
        src={product.image}
        alt={product.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
        {product.brand}
      </span>
    </div>
    <div className="p-4">
      <h3 className="font-display text-base font-bold text-card-foreground">{product.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
      <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Package className="h-3.5 w-3.5" />
        <span>{product.packSize}</span>
      </div>
      <div className="mt-3 flex gap-2">
        <Button size="sm" variant="outline" className="flex-1 text-xs" asChild>
          <a href="tel:+919876543210">
            <Phone className="mr-1 h-3.5 w-3.5" /> Call
          </a>
        </Button>
        <Button size="sm" className="flex-1 bg-success hover:bg-success/90 text-success-foreground text-xs" asChild>
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-1 h-3.5 w-3.5" /> WhatsApp
          </a>
        </Button>
      </div>
      <Link
        to={`/products/${product.id}`}
        className="mt-2 block text-center text-xs font-medium text-primary hover:underline"
      >
        View Details →
      </Link>
    </div>
  </div>
);

export default ProductCard;
