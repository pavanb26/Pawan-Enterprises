import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, MessageCircle, Package, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-primary hover:underline">← Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20">
      <div className="container">
        <Link to="/products" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Image */}
          <div className="overflow-hidden rounded-lg bg-muted">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>

          {/* Details */}
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {product.brand}
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold text-foreground md:text-3xl">{product.name}</h1>
            <p className="mt-3 text-muted-foreground">{product.description}</p>

            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              <span>Pack Size: <strong className="text-foreground">{product.packSize}</strong></span>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-foreground">Use Cases</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Ideal for interior & exterior applications in residential, commercial, and industrial projects.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-foreground">Key Benefits</h3>
              <ul className="mt-2 space-y-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" variant="outline" asChild>
                <a href="tel:+919876543210">
                  <Phone className="mr-2 h-4 w-4" /> Call for Price
                </a>
              </Button>
              <Button size="lg" className="bg-success hover:bg-success/90 text-success-foreground" asChild>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Inquiry
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
