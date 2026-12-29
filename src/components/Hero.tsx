"use client";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { useLang } from "@/lib/LangContext";
import Icon from "./Icon";
import QuoteLink from "./QuoteLink";

const VIDEO = "/videos/hero.mp4";
const POSTER = "/images/hero-bg.jpg";
// The film itself starts from black: the poster covers that moment.
const FADE_IN = 0.6;
// Measured on hero.mp4: a new scene every 2 seconds, with a dip to black from 1.7 s to 0.3 s of the next one.
// The last clear frame stays over the dip, then fades into the next scene. The file is not touched.
const SCENE = 2;
const KEEP_FROM = 1.4;
const DIP_FROM = 1.68;
const DIP_TO = 0.36;
// On phones the film is cropped to a tall frame: horizontal centre of the work shown in each of the five scenes.
const FOCUS = ["44%", "30%", "58%", "86%", "33%"];
const REDUCED = "(prefers-reduced-motion: reduce)";

export default function Hero() {
  const { t } = useLang();
  const video = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLCanvasElement>(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [covered, setCovered] = useState(true);
  const [held, setHeld] = useState(false);
  preload(POSTER, { as: "image", fetchPriority: "high" });

  const play = () => {
    const v = video.current;
    if (!v) return;
    // With reduced motion no <source> matches, so the file is only requested here, on demand.
    if (!v.currentSrc) v.src = VIDEO;
    v.play().catch(() => {}); // blocked autoplay: the poster stays and the button offers to play
  };

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true; // React does not always write the attribute; autoplay needs it
    const reduced = window.matchMedia(REDUCED);
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const sync = () => {
      if (reduced.matches || saveData) v.pause();
      else if (document.visibilityState === "visible" && !stoppedByUser.current) play();
    };
    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const byFrame = typeof HTMLVideoElement.prototype.requestVideoFrameCallback === "function";
    let hasStill = false;
    let frame = 0;
    const next = () => (byFrame ? v.requestVideoFrameCallback((_now, info) => onFrame(info.mediaTime)) : requestAnimationFrame(() => onFrame(v.currentTime)));
    const onFrame = (time: number) => {
      const at = time % SCENE;
      const c = still.current;
      const focus = FOCUS[Math.floor(time / SCENE) % FOCUS.length];
      v.style.setProperty("--focus-x", focus); // the scene changes under the held frame, so the shift is never seen
      if (c && v.readyState > 1 && at >= KEEP_FROM && at < DIP_FROM) {
        if (c.width !== v.videoWidth) { c.width = v.videoWidth; c.height = v.videoHeight; }
        c.getContext("2d")?.drawImage(v, 0, 0);
        c.style.setProperty("--focus-x", focus);
        hasStill = true;
      }
      setHeld(hasStill && (at >= DIP_FROM || at < DIP_TO));
      if (time >= FADE_IN) setCovered(false);
      frame = next();
    };
    frame = next();
    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    if (!v.paused && v.readyState > 2) onPlaying(); // already running before hydration
    sync();
    reduced.addEventListener("change", sync);
    const onVisible = () => { if (document.visibilityState === "visible" && !reduced.matches) sync(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      if (byFrame) v.cancelVideoFrameCallback(frame);
      else cancelAnimationFrame(frame);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const toggle = () => {
    stoppedByUser.current = playing;
    setStopped(playing);
    if (playing) video.current?.pause();
    else play();
  };

  return (
    <section id="home" className="hero">
      <div className="hero-media">
        <video ref={video} poster={POSTER} autoPlay muted loop playsInline preload="metadata" aria-label={t("Alcuni soffitti e pareti realizzati, con le luci LED accese", "Some of our ceilings and walls with the LED lights on")}>
          <source src={VIDEO} type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
        </video>
        <canvas ref={still} className="hero-still" data-held={held} aria-hidden="true" />
        {/* Above the video until it is really running, so there is never a black or empty box. The video itself is never hidden. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- same 28 KB file as the poster, already preloaded */}
        <img className="hero-poster" src={POSTER} alt="" data-covered={covered} />
        <button type="button" className="hero-toggle" onClick={toggle} aria-label={playing ? t("Metti in pausa il video", "Pause video") : t("Riproduci il video", "Play video")}>{stopped && <Icon name="play" />}</button>
      </div>
      <div className="hero-text">
        <div className="wrap hero-text-inner">
          <h1>{t("Cartongessista", "Drywall contractor")} <span>{t("a Busca e Cuneo", "in Busca and Cuneo")}</span></h1>
          <div className="hero-side">
            <p>{t("Controsoffitti, pareti e LED su misura.", "Bespoke ceilings, walls and LED lighting.")}</p>
            <div className="hero-actions">
              <QuoteLink placement="hero" className="button hero-quote" />
              <a className="link" href="#work">{t("Vedi i lavori", "See our work")}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
