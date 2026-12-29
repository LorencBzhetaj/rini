import type { CSSProperties } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LangContext";
import { ratio, type Photo } from "@/lib/photos";

interface Props {
  photo: Photo;
  /** Displayed width of the frame, as in the `sizes` attribute. */
  sizes: string;
  eager?: boolean;
  /** Set when the surrounding link or caption already names the photo. */
  decorative?: boolean;
}

/** A photo in its natural proportions, or in the CSS framing declared for it. */
export default function PhotoView({ photo, sizes, eager, decorative }: Props) {
  const { t } = useLang();
  const { crop } = photo;
  // A cropped frame needs a wider file than the frame itself.
  const scaled = crop && crop.w < 1
    ? sizes.replace(/(\d+(?:\.\d+)?)(vw|px)(?=\s*(?:,|$))/g, (_, n, unit) => `${Math.round(Number(n) / crop.w)}${unit}`)
    : sizes;
  return (
    <span className="photo" style={{ "--ratio": ratio(photo) } as CSSProperties}>
      <Image
        src={photo.src} width={photo.w} height={photo.h} sizes={scaled}
        alt={decorative ? "" : t(photo.it, photo.en)}
        loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined}
        style={crop && { width: `${100 / crop.w}%`, left: `${(-crop.x / crop.w) * 100}%`, top: `${(-crop.y / crop.h) * 100}%` }}
      />
    </span>
  );
}
