import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import Logo from "@/components/Logo";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site, telLink } from "@/data/site";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur">
      <div className="container flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" aria-label={`${site.name}, home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              end={l.path === "/"}
              className={({ isActive }) =>
                `border-b-[3px] pb-0.5 pt-1 font-medium transition-colors hover:text-primary ${
                  isActive ? "border-primary text-primary" : "border-transparent"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-5 md:flex lg:ml-0">
          <a
            href={telLink}
            aria-label={`Call ${site.phoneDisplay}`}
            title={site.phoneDisplay}
            className="btn btn-ghost !min-h-11 !w-11 !px-0"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <WhatsAppButton className="!min-h-11 !px-5">WhatsApp</WhatsAppButton>
        </div>

        <button
          type="button"
          className="-mr-2 p-2.5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-y bg-card px-6 pb-4 shadow-lg lg:hidden"
        >
          {navLinks.map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              end={l.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block border-b py-3.5 text-xl font-semibold last:border-0 ${
                  isActive ? "text-primary" : ""
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
