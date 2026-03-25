import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Footer = () => (
  <footer className="bg-navy text-navy-foreground relative overflow-hidden">

    {/* Top Gradient Line */}
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

    <div className="container py-16">

      <div className="grid gap-10 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h3 className="font-display text-xl font-bold tracking-wide">
            Pawan Enterprises
          </h3>

          <p className="mt-3 text-sm text-navy-foreground/70 leading-relaxed max-w-sm">
            Your trusted partner for quality construction materials, paints, and tile solutions.
            We deliver reliability, durability, and expert support for every project.
          </p>

          {/* Social / Actions */}
          <div className="mt-6 flex gap-4">

            <a
              href="https://wa.me/918623900325"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-md transition hover:scale-110 hover:bg-green-600"
            >
              <MessageCircle className="h-5 w-5" />
            </a>

            <a
              href="tel:+918623900325"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-md transition hover:scale-110 hover:bg-primary/90"
            >
              <Phone className="h-5 w-5" />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
            Quick Links
          </h4>

          <nav className="mt-4 flex flex-col gap-3 text-sm text-navy-foreground/70">
            {[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: "About Us", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="transition hover:text-white hover:translate-x-1"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
            Contact Info
          </h4>

          <div className="mt-4 flex flex-col gap-4 text-sm text-navy-foreground/70">

            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-4 w-4 text-primary" />
              <span>+91 8623900325</span>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-4 w-4 text-primary" />
              <span>
              customercare@pentorapaint.com</span>
            </div>

            <div className="flex items-start">
              <MapPin className="mt-1 h-4 w- text-primary" />
              <span>Shirol Janapur Road, Janapur, Udgir, Maharashtra, India
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-navy-foreground/50">
        © {new Date().getFullYear()} Pentora Paints. All rights reserved.
      </div>

    </div>
  </footer>
);

export default Footer;