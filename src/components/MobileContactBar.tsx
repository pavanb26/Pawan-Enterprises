import { useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getProduct } from "@/data/products";
import { productEnquiry, telLink, whatsappLink } from "@/data/site";

/** Call and WhatsApp stay in thumb reach on phones. On a product page the message names the product. */
const MobileContactBar = () => {
  const { pathname } = useLocation();
  const product = getProduct(pathname.match(/^\/products\/([^/]+)/)?.[1]);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t bg-background px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <a href={telLink} className="btn btn-ghost flex-1 !px-3">
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call
      </a>
      <WhatsAppButton
        href={product ? productEnquiry(product.name) : whatsappLink()}
        className="flex-[1.6] !px-3"
      >
        WhatsApp
      </WhatsAppButton>
    </div>
  );
};

export default MobileContactBar;
