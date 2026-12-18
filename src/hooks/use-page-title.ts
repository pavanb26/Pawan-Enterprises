import { useEffect } from "react";
import { site } from "@/data/site";

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title
      ? `${title} | ${site.name}`
      : `${site.name} | Tile adhesive, putty, primer and waterproofing in Udgir`;
  }, [title]);
};
