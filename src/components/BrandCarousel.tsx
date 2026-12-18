import { Link } from "react-router-dom";
import { brandLogos } from "@/data/brands";

/** Three copies back to back, scrolled left by exactly one copy's width, loop forever. */
const BrandCarousel = () => (
  <section className="overflow-hidden border-y bg-muted py-10" aria-label="Brands we supply">
    <div className="flex w-max brand-track">
      {[0, 1, 2].map((rep) => (
        <ul key={rep} className="flex shrink-0 gap-6 pr-6 md:gap-8 md:pr-8" aria-hidden={rep !== 0}>
          {brandLogos.map((b) => (
            <li key={b.name} className="w-32 shrink-0 md:w-40">
              <Link
                to={`/products?brand=${encodeURIComponent(b.name)}`}
                tabIndex={rep === 0 ? undefined : -1}
                className={`flex h-20 items-center justify-center rounded-xl p-3 transition-transform hover:-translate-y-1 motion-reduce:transform-none md:h-24 ${
                  b.name === "Birla White" ? "bg-[#009ee2] !p-0" : "bg-white"
                }`}
              >
                <img
                  src={b.logo}
                  alt={b.name}
                  loading={rep === 0 ? "eager" : "lazy"}
                  className={`object-contain ${
                    b.name === "Birla White" ? "h-full" : "max-h-full max-w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);

export default BrandCarousel;
