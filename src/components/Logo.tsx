import emblem from "@/assets/emblem.png";
import { site } from "@/data/site";

const Logo = () => (
  <span className="flex items-center gap-3">
    <img src={emblem} alt="" width={226} height={222} className="h-11 w-auto" />
    <span className="whitespace-nowrap text-lg font-bold leading-none tracking-tight">
      {site.name}
    </span>
  </span>
);

export default Logo;
