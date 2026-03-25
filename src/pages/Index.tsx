import { Link } from "react-router-dom";
import { Phone, MessageCircle, Shield, IndianRupee, Truck, Headphones, Paintbrush, Droplets, Layers, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDesktop from "@/assets/hero.jpeg";
import birlaLogo from "@/assets/brands/birla.png"
import asianLogo from "@/assets/brands/asian-paint.png"
import jointsealLogo from "@/assets/brands/jointseal.jfif";
import pentoraLogo from "@/assets/brands/pentora-paint.jpeg";
import heroMobile from "@/assets/hero-mobile.jpeg"
import '../App.css';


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

const brands = [
  { name: "Birla White", logo: birlaLogo },
  { name: "Asian Paints", logo: asianLogo },
  { name: "JointSeal", logo: jointsealLogo },
  { name: "Pentora Paints", logo: pentoraLogo },
];

const HomePage = () => (
  <div>
    {/* Hero */}


    <section className="relative overflow-hidden bg-navy">

{/* Image */}
<picture>
  <source media="(max-width: 768px)" srcSet={heroMobile} />
  <img
    src={heroDesktop}
    className="absolute inset-0 w-full h-full object-cover object-center"
  />
</picture>

{/* Overlay */}
<div className="absolute inset-0 bg-gradient-to-r md:from-black/60 md:via-black/40 md:to-transparent
                                    from-black/70 via-black/40 to-black/80" />

{/* Content */}
<div className="relative container min-h-[80vh] flex flex-col md:flex-row md:items-center">

  {/* LEFT TEXT (DESKTOP) / TOP TEXT (MOBILE) */}
  <div className="w-full md:w-1/2 text-white text-center md:text-left pt-16 md:pt-0">

    <h1 className="text-2xl font-bold md:text-5xl">
      All Construction & Tile Solutions in One Place
    </h1>

    <p className="mt-3 text-sm text-white/80 md:text-base">
      Premium paints, wall putty, tile adhesives, waterproofing chemicals and more — from brands you trust.
    </p>

    {/* DESKTOP BUTTONS */}
    <div className="hidden md:flex mt-6 gap-3">
      <a
        href="tel:+918623900325"
        className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg text-sm font-medium text-white"
      >
        Call Now
      </a>

      <a
        href="https://wa.me/918623900325"
        target="_blank"
        className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-lg text-sm font-medium text-white"
      >
        WhatsApp
      </a>
    </div>

  </div>

  {/* EMPTY RIGHT SPACE (DESKTOP ONLY) */}
  <div className="hidden md:block md:w-1/2" />

</div>

{/* MOBILE BUTTONS (BOTTOM) */}
<div className="md:hidden absolute bottom-6 left-0 w-full px-4">
  <div className="flex flex-col gap-3">

    <a
      href="tel:+918623900325"
      className="w-full text-center bg-blue-600 hover:bg-blue-700 py-3 rounded-lg text-white font-medium"
    >
      Call Now
    </a>

    <a
      href="https://wa.me/918623900325"
      target="_blank"
      className="w-full text-center bg-green-500 hover:bg-green-600 py-3 rounded-lg text-white font-medium"
    >
      WhatsApp
    </a>

  </div>
</div>

</section>

    {/* Brands */}
    <section className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto">

        {/* Title */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-gray-300" />
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
            Trusted Brands We Supply
          </p>
          <div className="h-px w-16 bg-gray-300" />
        </div>

        {/* Logo Slider */}
        <div className="relative overflow-hidden group">

          {/* Fade Left */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10" />

          {/* Fade Right */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling Track */}
          <div className="flex w-max gap-16 animate-scroll group-hover:[animation-play-state:paused]">

            {[...brands, ...brands].map((b, i) => (
              <div
                key={i}
                className="h-16 w-36 flex items-center justify-center transition transform hover:scale-105"
              >
                <img
                  src={b.logo}
                  alt={b.name}
                  className="max-h-full max-w-full object-contain  opacity-70 hover:opacity-100 transition duration-300"
                />
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>

    {/* Categories */}
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 border-b border-gray-100 md:py-24">
      <div className="container">
        <h2 className="text-center font-display text-2xl font-bold text-foreground md:text-3xl">Our Product Categories</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm text-muted-foreground">
          Everything you need for construction, tiling, and finishing — under one roof.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.title}
              to={c.link}
              className="group relative rounded-xl border border-gray-200 bg-white p-6 text-center transition duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                <c.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-gray-900 group-hover:text-primary transition">{c.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{c.desc}</p>
              {/* Arrow (hidden → show on hover) */}
              <div className="mt-4 text-primary opacity-0 translate-y-2 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="bg-muted py-16 md:py-24">
      <div className="container">
        <h2 className="text-center font-display text-2xl font-bold text-foreground md:text-3xl">Why Choose Us</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div key={w.title} className="group rounded-xl bg-white p-6 text-center shadow-sm border border-gray-200 transition duration-300 hover:shado-xl hover:-translate-y-1">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                <w.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-base font-semibold text-gray-900 group-hover:text-primary transition">{w.title}</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relazed">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="relative bg-primary py-20 text-center text-primary-foreground">

      {/* Background Glow Effect */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,white,transparent)]" />

      <div className="container relative z-10">

        {/* Heading */}
        <h2 className="font-display text-3xl font-bold md:text-4xl leading-tight">
          Ready to Start Your Project?
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-4 max-w-lg text-base text-primary-foreground/80">
          Get the best deals on construction materials, paints, and waterproofing solutions.
          Call or WhatsApp us now for instant assistance.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">

          {/* Call Button */}
          <a
            href="tel:+918623900325"
            className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary shadow-md transition hover:shadow-lg hover:scale-105"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/8623900325?text=Hi, I want to know more about your products"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-600 hover:shadow-lg hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Now
          </a>

        </div>

      </div>
    </section>
  </div>
);

export default HomePage;

