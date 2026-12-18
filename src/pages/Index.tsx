import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import house from "@/assets/house.webp";
import BrandCarousel from "@/components/BrandCarousel";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { categories, getProduct, products, productsIn } from "@/data/products";
import { site, telLink } from "@/data/site";
import { usePageTitle } from "@/hooks/use-page-title";

const picks = [
  "roff-tile-adhesive",
  "birla-waterproof-putty",
  "pentora-primer",
  "seepguard-2k",
  "standard-201",
  "birla-cement",
  "smartcare-grout",
  "trugrip-xtreme",
].map((id) => getProduct(id)!);

const HomePage = () => {
  usePageTitle();

  return (
    <>
      <Hero />

      <BrandCarousel />

      <section className="container py-16 md:py-24">
        <h2>Shop by job</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/products?category=${c.slug}`}
              className="panel group relative h-72 overflow-hidden rounded-3xl p-6 transition-colors hover:border-primary md:h-80 md:p-7"
            >
              <div
                className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_60%_65%_at_62%_80%,#5c6bff,transparent)]"
                aria-hidden="true"
              />
              <h3 className="relative text-xl font-semibold md:text-2xl">{c.name}</h3>
              <p className="relative mt-1 text-muted-foreground">
                {c.summary} ({productsIn(c.slug).length})
              </p>
              <div className="absolute inset-x-6 bottom-5 flex h-[56%] items-end justify-end gap-3">
                {c.cover.map((id) => (
                  <img
                    key={id}
                    src={getProduct(id)!.image}
                    alt=""
                    loading="lazy"
                    className="pack max-h-full min-w-0 max-w-[58%] object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transform-none"
                  />
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container pb-16 md:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2>From the catalogue</h2>
          <Link
            to="/products"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            See all {products.length} products
          </Link>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {picks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-t bg-[linear-gradient(180deg,#151b52,#2b359c)]">
        <div className="container grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="pt-16 lg:pb-24 lg:pt-24">
            <h2>Tell us about your site</h2>
            <p className="mt-4 max-w-[44ch] text-lg text-muted-foreground">
              Send the product and quantity and we'll reply with a price. Discounts on bulk orders,
              and delivery to your site or warehouse.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton />
              <a href={telLink} className="btn btn-ghost">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-muted-foreground">{site.hours}</p>
          </div>
          <img
            src={house}
            alt="Modern two-storey house lit up at night"
            width={1500}
            height={1064}
            loading="lazy"
            className="w-full [mask-image:linear-gradient(90deg,transparent,#000_14%)] lg:-mr-10 lg:w-[112%] lg:max-w-none"
          />
        </div>
      </section>
    </>
  );
};

export default HomePage;
