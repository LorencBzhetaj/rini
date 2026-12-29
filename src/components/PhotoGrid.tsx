"use client";
import type { CSSProperties } from "react";
import { useLang } from "@/lib/LangContext";
import { ratio, type Photo } from "@/lib/photos";
import PhotoView from "./PhotoView";
import { useLightbox } from "./Lightbox";

/** Photos in rows of equal height: every picture keeps its own proportions, nothing is forced into a square. */
export default function PhotoGrid({ photos, title }: { photos: Photo[]; title: string }) {
  const { t } = useLang();
  const { openAt, lightbox } = useLightbox(photos, title);
  const rows: Photo[][] = [];
  for (let i = 0; i < photos.length;) {
    const size = photos.length % 2 && (i === 0 && photos.length > 1) ? 3 : 2;
    rows.push(photos.slice(i, i + size));
    i += size;
  }
  return <>
    <div className="photo-rows">
      {rows.map((row) => {
        const total = row.reduce((sum, p) => sum + ratio(p), 0);
        return (
          <div className="photo-row" key={row[0].src}>
            {row.map((p) => (
              <a key={p.src} href={p.src} className="photo-link" style={{ "--ratio": ratio(p) } as CSSProperties} onClick={openAt(photos.indexOf(p))} aria-haspopup="dialog" aria-label={`${t("Ingrandisci la foto", "Enlarge photo")}: ${t(p.it, p.en)}`}>
                <PhotoView photo={p} decorative sizes={`(max-width: 699px) 92vw, ${Math.round((ratio(p) / total) * 1320)}px`} />
              </a>
            ))}
          </div>
        );
      })}
    </div>
    {lightbox}
  </>;
}
