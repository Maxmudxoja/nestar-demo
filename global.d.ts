// Next.js 14 only ships types for *.module.css, so declare the global stylesheet.
declare module "*/globals.css";

// Swiper 8 does not expose its types through package.json "exports".
declare module "swiper" {
  import type { SwiperModule } from "swiper/types";
  export const Navigation: SwiperModule;
  export const Pagination: SwiperModule;
}
