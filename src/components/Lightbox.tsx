"use client";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LangContext";
import type { Photo } from "@/lib/photos";
import Icon from "./Icon";

function LightboxDialog({ photos, start, title, onClose }: { photos: Photo[]; start: number; title: string; onClose: () => void }) {
  const { t } = useLang();
  const [index, setIndex] = useState(start);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const many = photos.length > 1;
  const move = (step: number) => setIndex((i) => (i + step + photos.length) % photos.length);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const photo = photos[index];
  return (
    <dialog
      ref={dialog} className="lightbox" aria-label={title} onCancel={onClose}
      onKeyDown={(event) => {
        if (!many || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className="lightbox-top">
        <p>{title}</p>
        <button autoFocus type="button" className="icon-button" onClick={onClose} aria-label={t("Chiudi la galleria", "Close gallery")}><Icon name="close" /></button>
      </div>
      <div
        className="lightbox-photo"
        onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
        onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null || !many) return;
          const delta = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <Image key={photo.src} src={photo.src} alt={t(photo.it, photo.en)} width={photo.w} height={photo.h} sizes="100vw" loading="eager" />
      </div>
      <div className="lightbox-bottom">
        {many && <button type="button" className="icon-button" onClick={() => move(-1)} aria-label={t("Foto precedente", "Previous photo")}><Icon name="previous" /></button>}
        <p aria-live="polite" aria-atomic="true">{t(photo.it, photo.en)}{many && <span>{index + 1} {t("di", "of")} {photos.length}</span>}</p>
        {many && <button type="button" className="icon-button" onClick={() => move(1)} aria-label={t("Foto successiva", "Next photo")}><Icon name="next" /></button>}
      </div>
    </dialog>
  );
}

/** Wire any set of photo links to one lightbox. Without JavaScript the links still open their target. */
export function useLightbox(photos: Photo[], title: string) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null); // Safari does not focus a clicked link, so remember it
  const close = () => {
    setIndex(null);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  };
  const openAt = (i: number) => (event: MouseEvent<HTMLElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setIndex(i);
  };
  const lightbox: ReactNode = index === null ? null : <LightboxDialog photos={photos} start={index} title={title} onClose={close} />;
  return { openAt, lightbox };
}
