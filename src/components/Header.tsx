import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed sticky top-0 z-50 border-b bg-white/90 backdrop-blur shadow-sm">
      <div className="container flex h-16 items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary shadow-sm">
            <span className="text-sm font-bold text-white">PE</span>
          </div>
          <span className="font-display text-lg font-bold text-gray-900">
            Pawan<span className="text-primary"> Enterprises</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((l) => {
            const isActive = location.pathname === l.path;

            return (
              <Link
                key={l.path}
                to={l.path}
                className="group relative text-sm font-medium"
              >
                <span
                  className={`transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-gray-500 group-hover:text-gray-900"
                  }`}
                >
                  {l.label}
                </span>

                {/* Underline */}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">

          <Button size="sm" variant="outline" asChild>
            <a href="tel:+918623900325">
              <Phone className="mr-1.5 h-4 w-4" />
              Call Now
            </a>
          </Button>

          <Button
            size="sm"
            asChild
            className="bg-green-500 hover:bg-green-600 text-white shadow-sm"
          >
            <a
              href="https://wa.me/918623900325"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-1.5 h-4 w-4" />
              WhatsApp
            </a>
          </Button>

        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white px-4 pb-4 animate-in slide-in-from-top-2 duration-200">

          <nav className="flex flex-col gap-2 pt-3">
            {navLinks.map((l) => {
              const isActive = location.pathname === l.path;

              return (
                <Link
                  key={l.path}
                  to={l.path}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-gray-100 text-primary"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className="mt-4 flex gap-2">

            <Button size="sm" variant="outline" className="flex-1" asChild>
              <a href="tel:+918623900325">
                <Phone className="mr-1.5 h-4 w-4" />
                Call
              </a>
            </Button>

            <Button
              size="sm"
              className="flex-1 bg-green-500 hover:bg-green-600 text-white"
              asChild
            >
              <a
                href="https://wa.me/918623900325"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-1.5 h-4 w-4" />
                WhatsApp
              </a>
            </Button>

          </div>

        </div>
      )}
    </header>
  );
};

export default Header;