import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { categories } from "@/data/products";
import { site, telLink } from "@/data/site";

const link = "hover:text-white hover:underline underline-offset-4";

const Footer = () => (
  <footer className="border-t bg-[#080c28] pb-24 md:pb-0">
    <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_0.8fr_1.6fr]">
      <div>
        <Logo />
        <p className="mt-5 max-w-[30ch] text-muted-foreground">{site.tagline}.</p>
      </div>
      <nav aria-label="Products">
        <p className="font-semibold">Products</p>
        <ul className="mt-3 space-y-2.5 text-muted-foreground">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={`/products?category=${c.slug}`} className={link}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Company">
        <p className="font-semibold">Company</p>
        <ul className="mt-3 space-y-2.5 text-muted-foreground">
          <li>
            <Link to="/about" className={link}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={link}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
      <address className="not-italic">
        <p className="font-semibold">Reach us</p>
        <ul className="mt-3 space-y-2.5 text-muted-foreground">
          <li>
            <a href={telLink} className={link}>
              {site.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`tel:${site.phone2}`} className={link}>
              {site.phone2Display}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={`${link} break-words`}>
              {site.email}
            </a>
          </li>
          <li>{site.address}</li>
          <li>{site.hours}</li>
        </ul>
      </address>
    </div>
    <div className="container">
      <p className="border-t py-5 text-sm text-muted-foreground">
        © {new Date().getFullYear()} {site.name}. Product names and logos belong to their brands.
      </p>
    </div>
  </footer>
);

export default Footer;
