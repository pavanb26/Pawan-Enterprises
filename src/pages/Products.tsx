import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const ProductsPage = () => {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <div className="bg-gray-50 py-16 md:py-20">
      <div className="container">

        {/* Header */}
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            Our Products
          </h1>
          <p className="mt-3 text-base text-gray-500">
            Explore our wide range of construction materials, paints, and tile solutions.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-3">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                active === cat
                  ? "bg-primary text-white border-primary shadow-md"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result count */}
        <p className="mt-6 text-sm text-gray-500">
          Showing <span className="font-semibold">{filtered.length}</span> products
        </p>

        {/* Products Grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.length > 0 ? (
            filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <p className="text-gray-500">No products found in this category.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductsPage;