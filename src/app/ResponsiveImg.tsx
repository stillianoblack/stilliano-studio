import type { ImgHTMLAttributes } from "react";
import { responsiveImgProps } from "@/data/caiden-responsive";

const DEFAULT_SIZES = "(max-width: 768px) 100vw, min(1120px, 92vw)";

type ResponsiveImgProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
};

export function ResponsiveImg({
  src,
  sizes = DEFAULT_SIZES,
  ...props
}: ResponsiveImgProps) {
  const media = responsiveImgProps(src, sizes);
  return <img {...props} {...media} />;
}
