import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { brandNames, categories, products, productsIn, searchProducts } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { usePageTitle } from "@/hooks/use-page-title";

const ProductsPage = () => {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const category = categories.find((c) => c.slug === params.get("category"));
  const brand = brandNames.find((b) => b === params.get("brand"));
  const shown = searchProducts(query, category?.slug, brand);

  usePageTitle(category?.name ?? brand ?? "Products");

  const set = (key: string, value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: key === "q" },
    );

  const chips = [
    { slug: "", name: "All", count: products.length },
    ...categories.map((c) => ({ slug: c.slug, name: c.name, count: productsIn(c.slug).length })),
  ];

  return (
    <div className="container py-12 md:py-16">
      <h1>Products</h1>

      <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_15rem]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search putty, tile adhesive, primer"
            className="field !mt-0 !pl-12"
            value={query}
            onChange={(e) => set("q", e.target.value)}
          />
        </div>
        <select
          aria-label="Brand"
          className="field !mt-0"
          value={brand ?? ""}
          onChange={(e) => set("brand", e.target.value)}
        >
          <option value="">All brands</option>
          {brandNames.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>

      <div
        className="-mx-6 mt-4 flex gap-2.5 overflow-x-auto px-6 py-1.5 lg:mx-0 lg:flex-wrap lg:px-0"
        role="group"
        aria-label="Filter by job"
      >
        {chips.map((c) => {
          const selected = c.slug === (category?.slug ?? "");
          return (
            <button
              key={c.name}
              type="button"
              aria-pressed={selected}
              onClick={() => set("category", c.slug)}
              className={`min-h-11 shrink-0 rounded-full border-[1.5px] px-5 text-sm font-semibold transition-colors ${
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-white"
              }`}
            >
              {c.name} ({c.count})
            </button>
          );
        })}
      </div>

      <p className="mt-7 text-muted-foreground" role="status">
        {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>

      {shown.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="panel mt-4 rounded-3xl p-8 md:p-12">
          <h2 className="!text-2xl">Nothing matches that</h2>
          <p className="mt-2 max-w-[50ch] text-muted-foreground">
            Try a shorter word or clear the filters. If you need something that isn't listed, ask us.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => setParams({})}>
              Clear filters
            </button>
            <WhatsAppButton
              href={whatsappLink(query ? `Hi, do you have ${query}?` : undefined)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
