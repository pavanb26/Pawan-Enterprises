import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-navy text-navy-foreground">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="font-display text-lg font-bold">Pentora Paints</h3>
          <p className="mt-2 text-sm text-navy-foreground/70">
            Your trusted partner for quality construction materials, paints, and tile solutions.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-success text-success-foreground transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href="tel:+919876543210"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:opacity-90"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <nav className="mt-3 flex flex-col gap-2 text-sm text-navy-foreground/70">
            <Link to="/" className="hover:text-navy-foreground transition-colors">Home</Link>
            <Link to="/products" className="hover:text-navy-foreground transition-colors">Products</Link>
            <Link to="/about" className="hover:text-navy-foreground transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-navy-foreground transition-colors">Contact</Link>
          </nav>
        </div>

        <div>
          <h4 className="font-semibold">Contact Info</h4>
          <div className="mt-3 flex flex-col gap-3 text-sm text-navy-foreground/70">
            <div className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <span>info@pentorapaints.com</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>123 Industrial Area, Mumbai, Maharashtra, India</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-navy-foreground/10 pt-6 text-center text-xs text-navy-foreground/50">
        © {new Date().getFullYear()} Pentora Paints. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
