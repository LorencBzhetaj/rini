// Every published photo, with its real size and what is visible in it.
// `crop` is a CSS framing (fractions of the original): files are never edited and the lightbox always shows the whole photo.
export interface Crop { x: number; y: number; w: number; h: number }
export interface Photo {
  src: string;
  w: number;
  h: number;
  it: string;
  en: string;
  crop?: Crop;
}

const photo = (src: string, w: number, h: number, it: string, en: string, crop?: Crop): Photo => ({ src, w, h, it, en, crop });

export const photos = {
  // Same room: living room with diagonal lines and TV wall
  livingWide: photo("/images/proj3-cover.jpg", 1269, 952, "Soggiorno con soffitto su due livelli, linee LED incassate e luce lungo il bordo", "Living room with a two-level ceiling, recessed LED lines and light along the edge"),
  livingCeiling: photo("/uploads/controfisi4.png", 1536, 2048, "Il soffitto visto dal basso: linee LED che si incrociano ad angolo e luce perimetrale", "The ceiling from below: LED lines crossing at the corners and perimeter light"),
  tvWall: photo("/uploads/paretti1.png", 1600, 1200, "Parete TV in cartongesso con luce LED che esce lungo il bordo del pannello", "Drywall TV wall with LED light coming from behind the edge of the panel", { x: 0, y: 0.2, w: 0.777, h: 0.6905 }),
  tvSide: photo("/uploads/controfisi3.png", 1536, 2048, "La parete TV vista di lato, con le linee LED del soffitto accese", "The TV wall from the side, with the ceiling LED lines switched on"),

  // Showroom
  showroomFrames: photo("/uploads/controfisi1.png", 2048, 1536, "Tre cornici LED sovrapposte sul soffitto dello showroom", "Three overlapping LED frames on the showroom ceiling"),
  showroomWide: photo("/uploads/controfisi2.png", 2048, 1536, "Le cornici LED viste verso la vetrina, con il cantiere ancora aperto", "The LED frames looking towards the shop window, with work still in progress"),
  showroomBack: photo("/images/proj5-cover.jpg", 952, 1269, "Le cornici LED viste dal lato opposto durante i lavori", "The LED frames from the opposite side during the work"),

  // Kitchen
  kitchenLit: photo("/images/proj6-cover.jpg", 1269, 952, "Cucina con soffitto a livelli e linee LED accese, finiture ancora in corso", "Kitchen with a multi-level ceiling and LED lines on, finishing still in progress", { x: 0, y: 0, w: 1, h: 0.6665 }),
  kitchenWip: photo("/images/proj5-b.jpg", 1269, 952, "Lo stesso soffitto durante la posa, con le sedi delle linee LED già ricavate", "The same ceiling during installation, with the LED line channels already in place"),

  // Other ceilings
  ceilingCross: photo("/uploads/controfisicover.png", 2048, 1536, "Controsoffitto con linee LED incrociate e luce indiretta perimetrale", "Ceiling with crossed LED lines and indirect perimeter light"),
  ceilingStairs: photo("/uploads/controfisi5.png", 2048, 1536, "Controsoffitto con due cornici LED sovrapposte accanto a una scala", "Ceiling with two overlapping LED frames beside a staircase", { x: 0, y: 0, w: 0.88, h: 0.782 }),
  ceilingCove: photo("/uploads/controfisi6.png", 2048, 1536, "Controsoffitto con vasca a luce indiretta, cornice LED e faretti", "Ceiling with an indirect light tray, LED frame and spotlights"),
  ceilingPanel: photo("/uploads/controfisi7.png", 2048, 1536, "Soggiorno in fase di finitura: controsoffitto con LED perimetrale e pannello TV in cartongesso", "Living room being finished: ceiling with perimeter LED and drywall TV panel"),
  ceilingFrame: photo("/uploads/controfisi8.png", 936, 715, "Cornice LED a soffitto con faretti incassati", "Ceiling LED frame with recessed spotlights"),

  // Other walls
  wallSlats: photo("/uploads/fotocover_image.png", 1600, 1200, "Parete TV con pannello scuro, listelli in legno e luce LED sopra e sotto", "TV wall with a dark panel, wood slats and LED light above and below"),
  wallTilted: photo("/uploads/parete2.png", 1461, 1600, "Parete TV in cartongesso con pannello a rilievo e mensola bassa", "Drywall TV wall with a raised panel and low shelf"),
  wallNiche: photo("/uploads/parete3.png", 1600, 1200, "Parete TV retroilluminata con nicchia verticale e ripiani in vetro", "Backlit TV wall with a vertical niche and glass shelves"),
  wallEntrance: photo("/images/proj2-cover.jpg", 1269, 952, "Ingresso con controsoffitto in cartongesso, linee LED e pannello TV", "Entrance with a drywall ceiling, LED lines and TV panel"),
  wallEvening: photo("/uploads/pareti5.png", 991, 870, "Parete TV con luce LED indiretta sopra e sotto il pannello", "TV wall with indirect LED light above and below the panel"),
  wallMarble: photo("/uploads/pareti6.png", 1200, 1600, "Parete TV con listelli in legno, pannello chiaro e linee LED a soffitto", "TV wall with wood slats, a light panel and LED ceiling lines"),
} satisfies Record<string, Photo>;

/** The two photo collections opened from the home page. */
export const ceilingCollection: Photo[] = [
  photos.ceilingStairs, photos.ceilingCross, photos.showroomFrames, photos.showroomWide, photos.tvSide,
  photos.livingCeiling, photos.ceilingCove, photos.ceilingPanel, photos.ceilingFrame,
];
export const wallCollection: Photo[] = [
  photos.wallSlats, photos.wallNiche, photos.wallMarble, photos.wallEvening, photos.wallTilted, photos.wallEntrance, photos.tvWall,
];

export const ratio = (p: Photo) => (p.crop ? (p.crop.w * p.w) / (p.crop.h * p.h) : p.w / p.h);
