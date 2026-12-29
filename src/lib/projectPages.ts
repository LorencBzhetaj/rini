import { projects, type Project } from "@/lib/data";
import { photos, type Photo } from "@/lib/photos";

type Text = { it: string; en: string };

// Single real projects that get their own page under /lavori/<slug>.
// Projects 1 and 2 are photo collections that overlap the service pages, so they open in the homepage gallery only.
// Copy describes only what the photos and the existing project data show.
export interface ProjectPageInfo {
  id: number;
  city: string;
  /** Shorter <title> for search results, when H1 plus city is too long. */
  metaTitleIT?: string;
  seoTitleIT: string;
  seoTitleEN: string;
  service: { href: string; it: string; en: string };
  /** Other services visible in the same project. */
  alsoServices: string[];
  /** One line for lists and covers. */
  summary: Text;
  /** First photo is the main view, the others are details or work in progress. */
  photos: Photo[];
  sections: { title: Text; text: Text }[];
}

export const projectPages: ProjectPageInfo[] = [
  {
    id: 3,
    city: "Busca",
    metaTitleIT: "Soggiorno con LED diagonali a Busca",
    seoTitleIT: "Soggiorno con LED lineari diagonali in cartongesso",
    seoTitleEN: "Living room with diagonal linear LED in drywall",
    service: { href: "/illuminazione-lineare", it: "Illuminazione lineare LED a incasso", en: "Recessed linear LED lighting" },
    alsoServices: ["/controsoffitti-led"],
    summary: {
      it: "Linee LED incassate che si incrociano ad angolo, dentro un soffitto incorniciato dalla luce indiretta.",
      en: "Recessed LED lines that cross at the corners, inside a ceiling framed by indirect light.",
    },
    photos: [photos.livingWide, photos.livingCeiling],
    sections: [
      {
        title: { it: "Due tipi di luce nello stesso soffitto", en: "Two kinds of light in one ceiling" },
        text: {
          it: "Lungo il bordo la striscia LED resta nascosta e si vede solo l’alone sul soffitto. Al centro, invece, le linee sono a vista: sottili, incassate nel cartongesso e disposte a coppie che si incrociano verso gli angoli.",
          en: "Along the edge the LED strip stays hidden and only its glow shows on the ceiling. In the middle the lines are visible: slim, recessed into the drywall and set in pairs that cross towards the corners.",
        },
      },
      {
        title: { it: "Cosa cambia nella stanza", en: "What changes in the room" },
        text: {
          it: "La luce arriva dal perimetro e dalle linee, senza una lampada appesa al centro. Il disegno del soffitto accompagna la parete TV e la finestra, che restano libere.",
          en: "Light comes from the perimeter and the lines, with no lamp hanging in the middle. The ceiling design runs alongside the TV wall and the window, which stay clear.",
        },
      },
    ],
  },
  {
    id: 4,
    city: "Busca",
    metaTitleIT: "Parete TV con LED indiretto a Busca",
    seoTitleIT: "Parete TV in cartongesso con LED indiretto",
    seoTitleEN: "Drywall TV wall with indirect LED",
    service: { href: "/pareti-attrezzate", it: "Pareti attrezzate in cartongesso con LED", en: "Drywall feature walls with LED" },
    alsoServices: ["/illuminazione-lineare"],
    summary: {
      it: "Un pannello in cartongesso sporge dalla parete, accoglie la TV e lascia uscire la luce lungo il bordo.",
      en: "A drywall panel stands out from the wall, holds the TV and lets light out along its edge.",
    },
    photos: [photos.tvWall, photos.tvSide],
    sections: [
      {
        title: { it: "Incasso e retroilluminazione sono due cose diverse", en: "The recess and the backlight are two different things" },
        text: {
          it: "L’incasso è lo spazio ricavato nel pannello per lo schermo. La retroilluminazione è la luce LED dietro il pannello: segue il perimetro e schiarisce il muro, quindi si vede l’alone e non la striscia.",
          en: "The recess is the space made in the panel for the screen. The backlight is the LED light behind the panel: it follows the perimeter and washes the wall, so you see the glow and not the strip.",
        },
      },
      {
        title: { it: "Cosa cambia nella stanza", en: "What changes in the room" },
        text: {
          it: "Intorno allo schermo c’è una luce morbida, che non punta verso chi guarda. A destra il pannello incontra una nicchia con mensole, illuminata anche quella: spazio per foto e oggetti senza aggiungere un mobile alto.",
          en: "There is soft light around the screen, and it does not point at the viewer. On the right the panel meets a lit niche with shelves: room for photos and objects without adding a tall cabinet.",
        },
      },
    ],
  },
  {
    id: 5,
    city: "Busca",
    seoTitleIT: "Frame LED geometrici per showroom",
    seoTitleEN: "Geometric LED frames for a showroom",
    service: { href: "/frame-led-geometrici", it: "Frame LED geometrici su misura", en: "Bespoke geometric LED frames" },
    alsoServices: ["/controsoffitti-led"],
    summary: {
      it: "Tre cornici luminose di misura diversa si sovrappongono sul soffitto, dalla sala fino alla vetrina.",
      en: "Three light frames of different sizes overlap on the ceiling, from the room to the shop window.",
    },
    photos: [photos.showroomFrames, photos.showroomWide, photos.showroomBack],
    sections: [
      {
        title: { it: "Come sono disposte le cornici", en: "How the frames are arranged" },
        text: {
          it: "La cornice più grande occupa la parte centrale del soffitto; le altre due diventano più piccole e si agganciano una all’altra agli angoli. Dove si sovrappongono, le linee si incrociano senza interrompersi. I binari neri con i faretti sono una luce separata.",
          en: "The largest frame takes the central part of the ceiling; the other two get smaller and link to each other at the corners. Where they overlap, the lines cross without a break. The black tracks with spotlights are a separate light.",
        },
      },
      {
        title: { it: "Cosa cambia nello spazio", en: "What changes in the space" },
        text: {
          it: "La luce diventa il disegno principale di una sala dal soffitto liscio e accompagna lo sguardo verso l’ingresso. Le foto sono state scattate con il cantiere ancora aperto.",
          en: "Light becomes the main design of a room with a plain ceiling and leads the eye to the entrance. The photos were taken while work was still in progress.",
        },
      },
    ],
  },
  {
    id: 6,
    city: "Busca",
    metaTitleIT: "Cucina con soffitto LED a cassettoni",
    seoTitleIT: "Cucina con soffitto a cassettoni LED in cartongesso",
    seoTitleEN: "Kitchen with LED coffered drywall ceiling",
    service: { href: "/controsoffitti-led", it: "Controsoffitti in cartongesso, anche con LED", en: "Drywall ceilings, also with LED" },
    alsoServices: ["/cartongesso-residenziale", "/illuminazione-lineare"],
    summary: {
      it: "Un riquadro ribassato con incasso centrale e due linee LED ad angolo, una per ogni livello.",
      en: "A lowered panel with a central recess and two angled LED lines, one for each level.",
    },
    photos: [photos.kitchenLit, photos.kitchenWip],
    sections: [
      {
        title: { it: "I livelli e le linee luminose", en: "The levels and the light lines" },
        text: {
          it: "Il riquadro centrale ha un incasso quadrato e una linea LED che lo contorna su due lati. Attorno, verso la finestra e la parete, corre una fascia ribassata con una seconda linea che piega ad angolo. Le due luci seguono la forma dei livelli.",
          en: "The central panel has a square recess and an LED line that runs around two of its sides. Around it, towards the window and the wall, a lowered band carries a second line that turns the corner. Both lights follow the shape of the levels.",
        },
      },
      {
        title: { it: "Durante la posa e con i LED accesi", en: "During installation and with the LEDs on" },
        text: {
          it: "Nella foto della posa le sedi delle linee sono già ricavate nel cartongesso, ancora senza luce. Nell’altra i LED sono accesi e si riconosce il disegno, mentre le finiture del soffitto sono ancora in corso. La luce arriva da più punti del soffitto invece che da uno solo al centro.",
          en: "In the installation photo the channels for the lines are already formed in the drywall, still without light. In the other the LEDs are on and the design is clear, while the ceiling finishes are still in progress. Light comes from several parts of the ceiling instead of a single point in the middle.",
        },
      },
    ],
  },
];

export const serviceNames: Record<string, Text> = {
  "/controsoffitti-led": { it: "Controsoffitti LED", en: "LED ceilings" },
  "/pareti-attrezzate": { it: "Pareti attrezzate", en: "Feature walls" },
  "/frame-led-geometrici": { it: "Frame LED geometrici", en: "Geometric LED frames" },
  "/cartongesso-residenziale": { it: "Cartongesso residenziale", en: "Residential drywall" },
  "/illuminazione-lineare": { it: "Illuminazione lineare", en: "Linear lighting" },
};

export type ProjectEntry = { project: Project; info: ProjectPageInfo };

export function projectPageList(): ProjectEntry[] {
  return projectPages
    .map((info) => ({ info, project: projects.find((p) => p.id === info.id) }))
    .filter((x): x is ProjectEntry => Boolean(x.project));
}

export function findProjectPage(slug: string) {
  return projectPageList().find((x) => x.project.slug === slug);
}

// "Soggiorno — 2025" -> { type: "Soggiorno", year: "2025" }
export function splitCategory(cat: string) {
  const [type, year] = cat.split("—").map((s) => s.trim());
  return { type, year };
}
