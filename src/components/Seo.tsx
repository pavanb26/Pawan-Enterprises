import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "@/data/site";

const SITE_URL = "https://www.pawanenterprises.com";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: SITE_URL,
  telephone: [site.phone, site.phone2],
  email: site.email,
  address: site.address,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
};

/** Site-wide LocalBusiness data (added once) and a canonical link kept in step with the route. */
const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (document.getElementById("local-business-jsonld")) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "local-business-jsonld";
    script.text = JSON.stringify(localBusiness);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = `${SITE_URL}${pathname}`;
  }, [pathname]);

  return null;
};

export default Seo;
