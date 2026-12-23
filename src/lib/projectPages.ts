import { projects, type Project } from "@/lib/data";

// Single real projects that get their own page under /lavori/<slug>.
// Projects 1 and 2 are photo collections that overlap the service pages, so they stay in the homepage modal only.
export interface ProjectPageInfo {
  id: number;
  city: string;
  seoTitleIT: string;
  seoTitleEN: string;
  service: { href: string; it: string; en: string };
}

export const projectPages: ProjectPageInfo[] = [
  {
    id: 3,
    city: "Busca",
    seoTitleIT: "Soggiorno con LED lineari diagonali in cartongesso",
    seoTitleEN: "Living room with diagonal linear LED in drywall",
    service: { href: "/illuminazione-lineare", it: "Illuminazione lineare LED a incasso", en: "Recessed linear LED lighting" },
  },
  {
    id: 4,
    city: "Busca",
    seoTitleIT: "Parete TV in cartongesso con LED indiretto",
    seoTitleEN: "Drywall TV wall with indirect LED",
    service: { href: "/pareti-attrezzate", it: "Pareti attrezzate in cartongesso con LED", en: "Drywall feature walls with LED" },
  },
  {
    id: 5,
    city: "Busca",
    seoTitleIT: "Frame LED geometrici per showroom",
    seoTitleEN: "Geometric LED frames for a showroom",
    service: { href: "/frame-led-geometrici", it: "Frame LED geometrici su misura", en: "Bespoke geometric LED frames" },
  },
  {
    id: 6,
    city: "Busca",
    seoTitleIT: "Cucina con soffitto a cassettoni LED in cartongesso",
    seoTitleEN: "Kitchen with LED coffered drywall ceiling",
    service: { href: "/controsoffitti-led", it: "Controsoffitti in cartongesso, anche con LED", en: "Drywall ceilings, also with LED" },
  },
];

export function projectPageList(): { project: Project; info: ProjectPageInfo }[] {
  return projectPages
    .map((info) => ({ info, project: projects.find((p) => p.id === info.id) }))
    .filter((x): x is { info: ProjectPageInfo; project: Project } => Boolean(x.project));
}

export function findProjectPage(slug: string) {
  return projectPageList().find((x) => x.project.slug === slug);
}

export function hasProjectPage(projectId: number) {
  return projectPages.some((p) => p.id === projectId);
}

// "Soggiorno — 2025" -> { type: "Soggiorno", year: "2025" }
export function splitCategory(cat: string) {
  const [type, year] = cat.split("—").map((s) => s.trim());
  return { type, year };
}
