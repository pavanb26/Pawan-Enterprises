import { Link } from "react-router-dom";
import house from "@/assets/house.webp";
import WhatsAppButton from "@/components/WhatsAppButton";
import { brandNames, categories, productsIn } from "@/data/products";
import { usePageTitle } from "@/hooks/use-page-title";

const AboutPage = () => {
  usePageTitle("About");

  return (
    <>
      <section className="hero-glow overflow-hidden">
        <div className="container grid items-end gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="pt-14 lg:py-24">
            <h1 className="!text-[clamp(2.2rem,1.4rem+2.8vw,3.75rem)]">
              One supplier for the whole building
            </h1>
            <p className="mt-6 max-w-[48ch] text-lg text-muted-foreground">
              Pawan Enterprises supplies construction and finishing materials from Udgir,
              Maharashtra. Contractors, builders and homeowners come to us for everything between the
              bare block and the finished room.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton />
              <Link to="/products" className="btn btn-ghost">
                See all products
              </Link>
            </div>
          </div>
          <img
            src={house}
            alt="Modern two-storey house lit up at night"
            width={1500}
            height={1064}
            className="w-full [mask-image:linear-gradient(90deg,transparent,#000_14%)]"
          />
        </div>
      </section>

      <section className="container grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2>How we work</h2>
          <div className="mt-6 space-y-5 text-lg text-muted-foreground">
            <p>
              Our aim is simple: good materials at competitive prices, with someone to ask when you
              are not sure what to use.
            </p>
            <p>
              We stock products from {brandNames.slice(0, -1).join(", ")} and {brandNames.at(-1)},
              give discounts on bulk orders, and deliver to your site or warehouse.
            </p>
          </div>
        </div>
        <div>
          <h2>What we stock</h2>
          <ul className="mt-5">
            {categories.map((c) => (
              <li key={c.slug} className="border-b">
                <Link
                  to={`/products?category=${c.slug}`}
                  className="flex min-h-14 items-center justify-between gap-4 py-2 text-lg font-semibold hover:text-primary"
                >
                  {c.name}
                  <span className="shrink-0 text-base font-normal text-muted-foreground">
                    {productsIn(c.slug).length} products
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
