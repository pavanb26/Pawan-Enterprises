import { Link } from "react-router-dom";
import PackPhoto from "@/components/PackPhoto";
import type { Product } from "@/data/products";

const ProductCard = ({ product }: { product: Product }) => (
  <article className="h-full">
    <Link
      to={`/products/${product.id}`}
      className="panel group flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-primary"
    >
      <PackPhoto product={product} className="aspect-square" />
      <div className="flex flex-1 flex-col p-4 md:p-5">
        <p className="text-sm text-muted-foreground">{product.brand}</p>
        <h3 className="mt-1 font-semibold leading-snug tracking-tight md:text-lg">
          {product.name}
        </h3>
        {product.packs.length > 0 && (
          <p className="mt-auto pt-3 text-sm text-muted-foreground">{product.packs.join(", ")}</p>
        )}
      </div>
    </Link>
  </article>
);

export default ProductCard;
