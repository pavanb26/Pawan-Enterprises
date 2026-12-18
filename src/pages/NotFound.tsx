import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/use-page-title";

const NotFound = ({ what = "page" }: { what?: "page" | "product" }) => {
  usePageTitle(`This ${what} isn't here`);

  return (
    <div className="hero-glow flex min-h-[70vh] items-center py-16 text-center">
      <div className="container">
        <h1>This {what} isn't here</h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg text-muted-foreground">
          The link may be old or mistyped. You can find everything we stock on the products page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/products" className="btn btn-primary">
            See all products
          </Link>
          <Link to="/" className="btn btn-ghost">
            Go to home page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
