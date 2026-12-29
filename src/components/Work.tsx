"use client";
import Link from "next/link";
import { useLang } from "@/lib/LangContext";
import { projects } from "@/lib/data";
import { findProjectPage, projectPageList, splitCategory, type ProjectEntry } from "@/lib/projectPages";
import { ceilingCollection, wallCollection, photos, type Photo } from "@/lib/photos";
import PhotoView from "./PhotoView";
import { useLightbox } from "./Lightbox";

function WorkCard({ entry: { project, info }, sizes, className }: { entry: ProjectEntry; sizes: string; className: string }) {
  const { t } = useLang();
  return (
    <article className={`work-card ${className}`}>
      <Link href={`/lavori/${project.slug}`}>
        <PhotoView photo={info.photos[0]} sizes={sizes} />
        <h3>{t(info.seoTitleIT, info.seoTitleEN)}</h3>
      </Link>
      <p>{t(info.summary.it, info.summary.en)}</p>
    </article>
  );
}

function Collection({ id, list, cover, href }: { id: number; list: Photo[]; cover: Photo; href: string }) {
  const { t } = useLang();
  const project = projects.find((p) => p.id === id)!;
  const title = t(project.titleIT, project.titleEN);
  const { openAt, lightbox } = useLightbox(list, title);
  return (
    <article className="collection">
      <a href={href} onClick={openAt(0)} aria-haspopup="dialog">
        <PhotoView photo={cover} decorative sizes="(max-width: 699px) 42vw, 420px" />
        <span className="collection-text">
          <strong>{title}</strong>
          <span className="link">{t("Apri la galleria", "Open gallery")} <span className="muted">({list.length} {t("foto", "photos")})</span></span>
        </span>
      </a>
      {lightbox}
    </article>
  );
}

export default function Work() {
  const { t } = useLang();
  const show = (slug: string) => findProjectPage(slug)!;
  return (
    <section id="work" className="section wrap">
      <div className="section-head">
        <h2>{t("Lavori realizzati", "Completed work")}</h2>
        <p>{t("Una selezione dei nostri lavori. Apri le raccolte per osservare soluzioni, dettagli e fasi di posa.", "A selection of our work. Open each collection to explore solutions, details and installation stages.")}</p>
      </div>

      <WorkCard entry={show("soggiorno-led-pennello")} className="work-lead" sizes="(max-width: 1399px) 94vw, 1320px" />
      <div className="work-pair">
        <WorkCard entry={show("frame-led-geometrici")} className="work-a" sizes="(max-width: 699px) 92vw, 620px" />
        <WorkCard entry={show("parete-tv-led-indiretto")} className="work-b" sizes="(max-width: 699px) 92vw, 700px" />
      </div>

      <div className="work-more">
        <div className="work-index">
          <h3>{t("Le schede dei lavori", "Project pages")}</h3>
          <ul>
            {projectPageList().map(({ project, info }) => (
              <li key={project.slug}>
                <Link href={`/lavori/${project.slug}`}>{t(project.titleIT, project.titleEN)}</Link>
                <span className="muted">{info.city}, {splitCategory(project.catIT).year}</span>
              </li>
            ))}
          </ul>
          <Link className="button button-secondary" href="/lavori">{t("Tutti i lavori", "All projects")}</Link>
        </div>
        <div className="work-collections">
          <Collection id={1} list={ceilingCollection} cover={photos.ceilingStairs} href="/controsoffitti-led#gallery" />
          <Collection id={2} list={wallCollection} cover={photos.wallSlats} href="/pareti-attrezzate#gallery" />
        </div>
      </div>
    </section>
  );
}
