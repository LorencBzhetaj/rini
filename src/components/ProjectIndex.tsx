"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import PhotoView from "@/components/PhotoView";
import { useLang } from "@/lib/LangContext";
import { projectPageList, splitCategory } from "@/lib/projectPages";

// Photo sizes for each place of the composition: wide, pair, wide.
const layout = ["(max-width: 1399px) 94vw, 1320px", "(max-width: 699px) 92vw, 620px", "(max-width: 699px) 92vw, 700px", "(max-width: 1399px) 94vw, 1320px"];

const guide = [
  {
    it: "Luce indiretta", en: "Indirect light",
    textIT: "La striscia LED è nascosta nel bordo del controsoffitto o dietro un pannello. Si vede l’alone sul muro o sul soffitto, non la sorgente. È la scelta per chi vuole una luce diffusa.",
    textEN: "The LED strip is hidden in the edge of the ceiling or behind a panel. You see the glow on the wall or ceiling, not the source. It suits those who want diffused light.",
    project: ["/lavori/parete-tv-led-indiretto", "la parete TV", "the TV wall"], service: ["/pareti-attrezzate", "pareti attrezzate", "feature walls"],
  },
  {
    it: "Linee incassate", en: "Recessed lines",
    textIT: "Il profilo luminoso è a vista, a filo del cartongesso. Le linee possono essere dritte, diagonali o incrociate e danno una direzione alla stanza. Nel soggiorno sono abbinate alla luce indiretta.",
    textEN: "The light profile is visible and flush with the drywall. Lines can be straight, diagonal or crossed and give the room a direction. In the living room they are combined with indirect light.",
    project: ["/lavori/soggiorno-led-pennello", "il soggiorno con linee diagonali", "the living room with diagonal lines"], service: ["/illuminazione-lineare", "illuminazione lineare", "linear lighting"],
  },
  {
    it: "Cornici geometriche", en: "Geometric frames",
    textIT: "Le linee si chiudono in riquadri, anche sovrapposti. Servono una superficie ampia e un soffitto abbastanza libero, perché il disegno si legga da lontano come nello showroom.",
    textEN: "The lines close into frames, which can also overlap. They need a wide surface and a fairly clear ceiling, so the design reads from a distance as it does in the showroom.",
    project: ["/lavori/frame-led-geometrici", "le cornici dello showroom", "the showroom frames"], service: ["/frame-led-geometrici", "frame LED su misura", "bespoke LED frames"],
  },
  {
    it: "Soffitto a cassettoni", en: "Coffered ceiling",
    textIT: "Il soffitto è costruito su livelli diversi, con riquadri e incassi. Qui conta prima la forma, poi la luce che ne segue i bordi. L’altezza della stanza va valutata prima di decidere.",
    textEN: "The ceiling is built on different levels, with panels and recesses. Shape comes first here, then the light that follows its edges. Room height has to be assessed before deciding.",
    project: ["/lavori/cucina-soffitto-cassettoni", "il soffitto della cucina", "the kitchen ceiling"], service: ["/controsoffitti-led", "controsoffitti in cartongesso", "drywall ceilings"],
  },
];

const toSend = [
  ["Una foto dell’intera stanza e una del soffitto o della parete da rifare.", "A photo of the whole room and one of the ceiling or wall to be redone."],
  ["Lunghezza, larghezza e altezza della stanza, anche approssimative.", "Length, width and height of the room, even approximate."],
  ["Il comune in cui si trova e il tipo di intervento che hai in mente.", "The town where it is and the type of work you have in mind."],
  ["Per una parete TV, le misure dello schermo e della staffa.", "For a TV wall, the screen and bracket dimensions."],
];

export default function ProjectIndex() {
  const { t } = useLang();
  return <>
    <Navbar />
    <main id="main-content">
      <section className="page-head wrap">
        <h1>{t("Lavori realizzati in cartongesso", "Completed drywall projects")}</h1>
        <p className="lead">{t("Da oltre 10 anni e con più di 200 progetti realizzati: ecco alcuni lavori in cartongesso e LED realizzati a Busca, con foto e dettagli.", "Over 10 years and more than 200 completed projects: here are some of our drywall and LED projects in Busca, with photos and details.")}</p>
      </section>

      <section className="wrap project-list" aria-label={t("Elenco dei lavori", "Project list")}>
        {projectPageList().map(({ project, info }, i) => (
          <article key={project.slug} className="work-card">
            <Link href={`/lavori/${project.slug}`}>
              <PhotoView photo={info.photos[0]} sizes={layout[i]} eager={i === 0} />
              <h2>{t(info.seoTitleIT, info.seoTitleEN)}</h2>
            </Link>
            <p>{t(info.summary.it, info.summary.en)}</p>
            <p className="muted">{t(splitCategory(project.catIT).type, splitCategory(project.catEN).type)}, {info.city}, {splitCategory(project.catIT).year}</p>
          </article>
        ))}
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <h2>{t("Quale soluzione scegliere", "Which solution to choose")}</h2>
            <p>{t("Le differenze tra i quattro tipi di lavoro che vedi in questa pagina, con un esempio per ciascuno.", "The differences between the four types of work on this page, with an example of each.")}</p>
          </div>
          <div className="guide">
            {guide.map((g) => (
              <article key={g.it}>
                <h3>{t(g.it, g.en)}</h3>
                <p>{t(g.textIT, g.textEN)}</p>
                <p>{t("Guarda ", "See ")}<Link className="link" href={g.project[0]}>{t(g.project[1], g.project[2])}</Link>{t(" o leggi il servizio ", " or read about ")}<Link className="link" href={g.service[0]}>{t(g.service[1], g.service[2])}</Link>.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap split">
        <h2>{t("Cosa inviare per un preventivo", "What to send for a quote")}</h2>
        <div>
          <ul className="plain-list">{toSend.map(([it, en]) => <li key={it}>{t(it, en)}</li>)}</ul>
          <p>{t("Non sai ancora quale soluzione fa per te? ", "Not sure yet which solution suits you? ")}<Link className="link" href="/#services">{t("Scopri tutti i servizi in cartongesso", "Explore all drywall services")}</Link>.</p>
        </div>
      </section>
      <Contact />
    </main>
    <Footer />
  </>;
}
