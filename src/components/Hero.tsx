import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getProduct } from "@/data/products";
import { site } from "@/data/site";

// Back row first. Sizes and positions are percentages of the stage.
const lineup = [
  { id: "birla-waterproof-putty", left: 9, width: 20, bottom: 13 },
  { id: "smartcare-ezy-white", left: 29, width: 22, bottom: 16 },
  { id: "super-stucco", left: 51, width: 21, bottom: 16 },
  { id: "birla-texture", left: 72, width: 18.5, bottom: 13 },
  { id: "base-101", left: 0, width: 19, bottom: 2 },
  { id: "trugrip-dynamo", left: 20, width: 18, bottom: 0 },
  { id: "pentora-primer", left: 37.5, width: 25, bottom: -2 },
  { id: "trugrip-ultra", left: 62, width: 18.5, bottom: 0 },
  { id: "roff-tile-adhesive", left: 80, width: 19, bottom: 2 },
];

const Hero = () => (
  <section className="hero-glow overflow-hidden">
    <div className="container pt-12 text-center md:pt-16 lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-x-10 lg:py-10 lg:text-left">
      <div>
        <h1 className="mx-auto max-w-[16ch] lg:mx-0 lg:max-w-[12ch] lg:text-[2.75rem] xl:text-[3.25rem]">
          {site.tagline}
        </h1>
        <p className="mx-auto mt-5 max-w-[52ch] text-muted-foreground md:text-lg lg:mx-0 lg:max-w-[36ch]">
          Tile adhesive, putty, primer, waterproofing and wood glue from brands builders know,
          supplied from Udgir.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <WhatsAppButton />
          <Link to="/products" className="btn btn-ghost">
            See all products
          </Link>
        </div>
      </div>

      <div className="relative mx-auto mt-10 aspect-[2.05] w-[max(100%,38rem)] max-w-[64rem] max-sm:left-1/2 max-sm:-translate-x-1/2 lg:mt-0 lg:w-full lg:max-w-none lg:translate-x-0">
        {lineup.map((item, i) => {
          const product = getProduct(item.id)!;
          return (
            <Link
              key={item.id}
              to={`/products/${item.id}`}
              className="hero-pack absolute rounded-lg"
              style={
                {
                  left: `${item.left}%`,
                  width: `${item.width}%`,
                  bottom: `${item.bottom + 5}%`,
                  "--i": i,
                } as CSSProperties
              }
            >
              <img src={product.image} alt={product.name} className="pack w-full" />
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default Hero;
