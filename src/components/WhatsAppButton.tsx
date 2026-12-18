import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";

type Props = { href?: string; children?: ReactNode; className?: string };

const WhatsAppButton = ({
  href = whatsappLink(),
  children = "Ask on WhatsApp",
  className = "",
}: Props) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn btn-primary ${className}`}
  >
    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
    {children}
  </a>
);

export default WhatsAppButton;
