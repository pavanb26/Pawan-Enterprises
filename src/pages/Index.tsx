import { Link } from "react-router-dom";
import { Phone, MessageCircle, Shield, IndianRupee, Truck, Headphones, Paintbrush, Droplets, Layers, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const categories = [
  { icon: Paintbrush, title: "Wall Solutions", desc: "Putty, primers, textures & paints", link: "/products" },
  { icon: Layers, title: "Tile Adhesives", desc: "Adhesives & grout for all tiles", link: "/products" },
  { icon: Droplets, title: "Waterproofing", desc: "Chemicals & membranes", link: "/products" },
  { icon: Hammer, title: "Paints & Primers", desc: "Interior & exterior finishes", link: "/products" },
];

const whyUs = [
  { icon: Shield, title: "Quality Products", desc: "Trusted brands like Birla White, Asian Paints & more" },
  { icon: IndianRupee, title: "Best Price", desc: "Competitive pricing with bulk order discounts" },
  { icon: Truck, title: "Fast Delivery", desc: "Prompt delivery to your site or warehouse" },
  { icon: Headphones, title: "Expert Support", desc: "Technical guidance from experienced professionals" },
];

const brands = ["Birla White", "Asian Paints", "JointSeal", "Pentora Paints"];

const HomePage = () => (
  <div>
    {/* Hero */}
    <section className="relative overflow-hidden bg-navy">
      <img
        src={heroBg}
        alt="Construction materials warehouse"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50" />
      <div className="container relative z-10 flex flex-col items-start justify-center py-24 md:py-36">
        <h1 className="max-w-2xl font-display text-3xl font-extrabold leading-tight text-navy-foreground md:text-5xl">
          All Construction & Tile Solutions in One Place
        </h1>
        <p className="mt-4 max-w-lg text-base text-navy-foreground/75 md:text-lg">
          Premium paints, wall putty, tile adhesives, waterproofing chemicals and more — from brands you trust.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <a href="tel:+919876543210">
              <Phone className="mr-2 h-4 w-4" /> Call Now
            </a>
          </Button>
          <Button size="lg" className="bg-success hover:bg-success/90 text-success-foreground" asChild>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>

    {/* Brands */}
    <section className="border-b border-border bg-card py-8">
      <div className="container">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">Trusted Brands We Supply</p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {brands.map((b) => (
            <span key={b} className="font-display text-base font-bold text-foreground/60 md:text-lg">{b}</span>
          ))}
        </div>
      </div>
    </section>

    {/* Categories */}
    <section className="py-16 md:py-24">
      <div className="container">
        <h2 className="text-center font-display text-2xl font-bold text-foreground md:text-3xl">Our Product Categories</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm text-muted-foreground">
          Everything you need for construction, tiling, and finishing — under one roof.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.title}
              to={c.link}
              className="group flex flex-col items-center rounded-lg border border-border bg-card p-6 text-center shadow-card transition-shadow hover:shadow-elevated"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-card-foreground">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="bg-muted py-16 md:py-24">
      <div className="container">
        <h2 className="text-center font-display text-2xl font-bold text-foreground md:text-3xl">Why Choose Us</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div key={w.title} className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <w.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-display text-sm font-bold text-foreground">{w.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-primary py-16 text-center text-primary-foreground">
      <div className="container">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Ready to Start Your Project?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-primary-foreground/80">
          Get in touch today for the best prices on construction materials and paints.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button size="lg" variant="secondary" asChild>
            <a href="tel:+919876543210">
              <Phone className="mr-2 h-4 w-4" /> Call Now
            </a>
          </Button>
          <Button size="lg" className="bg-success hover:bg-success/90 text-success-foreground" asChild>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  </div>
);

export default HomePage;
