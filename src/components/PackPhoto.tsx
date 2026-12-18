import pentoraLogo from "@/assets/brands/pentora-paint.jpeg";
import type { Product } from "@/data/products";

type Props = { product: Product; className?: string; eager?: boolean };

/** The real pack on a lit stage. Falls back to the brand when there is no photo yet. */
const PackPhoto = ({ product, className = "", eager }: Props) => (
  <div className={`stage flex items-center justify-center overflow-hidden p-[9%] ${className}`}>
    {product.image ? (
      <img
        src={product.image}
        alt={`${product.name} pack`}
        loading={eager ? "eager" : "lazy"}
        className="pack h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
      />
    ) : (
      <span className="flex flex-col items-center gap-3 text-center text-sm">
        {product.brand === "Pentora Paints" && (
          <img src={pentoraLogo} alt="" className="w-28 rounded-xl md:w-32" />
        )}
        Pack photo coming soon
      </span>
    )}
  </div>
);

export default PackPhoto;
