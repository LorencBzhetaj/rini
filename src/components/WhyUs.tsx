"use client";
import { useLang } from "@/lib/LangContext";
import { stats } from "@/lib/data";
import { photos } from "@/lib/photos";
import PhotoView from "./PhotoView";

const points = [
  ["Design su misura", "Custom design", "Forme e proporzioni pensate per il tuo ambiente, dalle pareti ai soffitti.", "Shapes and proportions designed for your room, from walls to ceilings."],
  ["Luce integrata", "Integrated light", "Profili lineari, luce indiretta e cornici luminose si integrano nel cartongesso.", "Linear profiles, indirect light and illuminated frames integrated into drywall."],
  ["Un confronto diretto", "A direct conversation", "Un preventivo gratuito e dettagliato per definire insieme il lavoro da realizzare.", "A free, detailed quote to define the work together."],
];

export default function WhyUs() {
  const { t } = useLang();
  return (
    <section id="why" className="section wrap about">
      <div className="about-photo"><PhotoView photo={photos.livingCeiling} sizes="(max-width: 899px) 70vw, 460px" /></div>
      <div className="about-text">
        <h2>{t("Chi è M.B Cartongesso", "About M.B Cartongesso")}</h2>
        <p className="lead">{t("Da oltre 10 anni realizziamo controsoffitti, pareti e soluzioni LED per abitazioni e spazi commerciali a Busca, Cuneo, Saluzzo, Fossano, Savigliano e in tutta la provincia di Cuneo.", "For over 10 years we have been creating ceilings, walls and LED solutions for homes and commercial spaces in Busca, Cuneo, Saluzzo, Fossano, Savigliano and across the province of Cuneo.")}</p>
        <dl className="about-facts">
          {stats.slice(0, 2).map((s) => <div key={s.num}><dt>{t(s.labelIT, s.labelEN)}</dt><dd>{s.num}</dd></div>)}
        </dl>
        <ul className="about-points">
          {points.map(([it, en, descIT, descEN]) => <li key={it}><h3>{t(it, en)}</h3><p>{t(descIT, descEN)}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
