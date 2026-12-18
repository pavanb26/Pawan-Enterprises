import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import PackPhoto from "@/components/PackPhoto";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  categories,
  getProduct,
  movedProducts,
  productsIn,
  type Product,
} from "@/data/products";
import { productEnquiry, telLink } from "@/data/site";
import { usePageTitle } from "@/hooks/use-page-title";
import NotFound from "./NotFound";

const ProductView = ({ product }: { product: Product }) => {
  const [pack, setPack] = useState(product.packs.length === 1 ? product.packs[0] : "");
  const category = categories.find((c) => c.slug === product.category)!;
  const related = productsIn(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  usePageTitle(product.name);

  return (
    <div className="container py-8 md:py-12">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-x-2 text-muted-foreground">
          <li>
            <Link to="/products" className="underline underline-offset-4 hover:text-white">
              Products
            </Link>{" "}
            /
          </li>
          <li>
            <Link
              to={`/products?category=${category.slug}`}
              className="underline underline-offset-4 hover:text-white"
            >
              {category.name}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid items-start gap-9 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <PackPhoto
          product={product}
          eager
          className="aspect-square max-h-[34rem] w-full rounded-3xl lg:sticky lg:top-28"
        />

        <div>
          <Link
            to={`/products?brand=${encodeURIComponent(product.brand)}`}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {product.brand}
          </Link>
          <h1 className="mt-2 !text-[clamp(1.9rem,1.4rem+2vw,3rem)]">{product.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{product.type}</p>

          {product.packs.length > 0 && (
            <fieldset className="mt-7">
              <legend className="font-semibold">Pack size</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.packs.map((p) => (
                  <label key={p} className="cursor-pointer">
                    <input
                      type="radio"
                      name="pack"
                      className="peer sr-only"
                      checked={pack === p}
                      onChange={() => setPack(p)}
                    />
                    <span className="flex min-h-11 items-center rounded-xl border-[1.5px] px-4 font-medium peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                      {p}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <WhatsAppButton href={productEnquiry(product.name, pack)}>
              {pack ? `Ask price for ${pack}` : "Ask for price"}
            </WhatsAppButton>
            <a href={telLink} className="btn btn-ghost">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call now
            </a>
          </div>

          {product.specs.length > 0 ? (
            <dl className="panel mt-9 rounded-2xl px-5 md:px-7">
              {product.specs.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-x-5 border-b py-4 last:border-0 sm:grid-cols-[10rem_1fr]"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="panel mt-9 rounded-2xl p-5 text-muted-foreground md:px-7">
              Ask us for pack sizes and technical details.
            </p>
          )}

          {product.features && (
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 md:mt-24">
          <h2>More in {category.name.toLowerCase()}</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const ProductDetail = () => {
  const { id = "" } = useParams();
  const product = getProduct(id);

  if (product) return <ProductView key={id} product={product} />;
  if (movedProducts[id]) return <Navigate to={`/products/${movedProducts[id]}`} replace />;
  return <NotFound what="product" />;
};

export default ProductDetail;
