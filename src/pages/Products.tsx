import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const ProductsPage = () => {
  const [active, setActive] = useState<string>("All");

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div className="py-12 md:py-20">
      <div className="container">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">Our Products</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse our full range of construction materials, paints, and tile solutions.
        </p>

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
