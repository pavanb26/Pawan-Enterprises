import { Shield, Users, Award } from "lucide-react";

const AboutPage = () => (
  <div className="py-12 md:py-20">
    <div className="container max-w-3xl">
      <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">About Us</h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        At <strong className="text-foreground">Pawan Enterprises</strong>, we are a trusted supplier of high-quality construction materials, paints, and tile solutions. With years of experience in the industry, we partner with leading brands like <strong className="text-foreground">Birla White</strong>, <strong className="text-foreground">Asian Paints</strong>, <strong className="text-foreground">Pentora Paints</strong> and <strong className="text-foreground">JointSeal</strong> to deliver products that professionals and homeowners rely on.
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Our mission is simple — provide the best construction and finishing materials at competitive prices with expert guidance. Whether you're building a new home, renovating, or working on a large-scale commercial project, we have everything you need under one roof.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          { icon: Shield, title: "Trusted Brands", desc: "We stock only genuine products from India's top manufacturers." },
          { icon: Users, title: "Expert Team", desc: "Our team provides technical support and product recommendations." },
          { icon: Award, title: "Years of Experience", desc: "Serving contractors, builders, and homeowners with reliability." },
        ].map((item) => (
          <div key={item.title} className="rounded-lg border border-border bg-card p-5 shadow-card">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-3 font-display text-sm font-bold text-card-foreground">{item.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AboutPage;
