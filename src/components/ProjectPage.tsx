"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import Breadcrumb from "@/components/Breadcrumb";
import PhotoView from "@/components/PhotoView";
import QuoteLink from "@/components/QuoteLink";
import { useLightbox } from "@/components/Lightbox";
import { useLang } from "@/lib/LangContext";
import { ratio } from "@/lib/photos";
import { findProjectPage, projectPageList, serviceNames, splitCategory, type ProjectEntry } from "@/lib/projectPages";

const BASE_URL = "https://www.mbcartongesso.com";

export default function ProjectPage({ slug }: { slug: string }) {
  const entry = findProjectPage(slug);
  return entry ? <Project {...entry} /> : null;
}

function Project({ project, info }: ProjectEntry) {
  const { t } = useLang();
  const title = t(`${info.seoTitleIT} a ${info.city}`, `${info.seoTitleEN} in ${info.city}`);
  const { openAt, lightbox } = useLightbox(info.photos, title);
  const category = splitCategory(t(project.catIT, project.catEN));
  const others = projectPageList().filter((x) => x.project.slug !== project.slug);
  const [, ...details] = info.photos;

  const figure = (index: number, sizes: string, eager = false) => {
    const photo = info.photos[index];
    return (
      <figure key={photo.src} style={index ? { flexGrow: ratio(photo) * 10 } : undefined}>
        <a href={photo.src} className="photo-link" onClick={openAt(index)} aria-haspopup="dialog" aria-label={`${t("Vedi la foto intera", "View the full photo")}: ${t(photo.it, photo.en)}`}>
          <PhotoView photo={photo} sizes={sizes} eager={eager} />
        </a>
        <figcaption>{t(photo.it, photo.en)}</figcaption>
      </figure>
    );
  };

  // Mirrors the visible breadcrumb.
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Lavori", item: `${BASE_URL}/lavori` },
      { "@type": "ListItem", position: 3, name: project.titleIT, item: `${BASE_URL}/lavori/${project.slug}` },
    ],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <Navbar />
    <main id="main-content">
      <section className="page-head wrap">
        <Breadcrumb parent={{ href: "/lavori", label: t("Lavori", "Work") }} current={t(project.titleIT, project.titleEN)} />
        <h1>{title}</h1>
      </section>

      <section className="wrap project-main">
        {figure(0, "(max-width: 899px) 94vw, 870px", true)}
        <div className="project-facts">
          <p>{t(project.descIT, project.descEN)}</p>
          <dl>
            <div><dt>{t("Ambiente", "Space")}</dt><dd>{category.type}</dd></div>
            {category.year && <div><dt>{t("Anno", "Year")}</dt><dd>{category.year}</dd></div>}
            <div><dt>{t("Luogo", "Location")}</dt><dd>{info.city} (Cuneo)</dd></div>
            <div><dt>{t("Servizio", "Service")}</dt><dd><Link className="link" href={info.service.href}>{t(info.service.it, info.service.en)}</Link></dd></div>
          </dl>
          <QuoteLink placement="project" />
        </div>
      </section>

      <section className={`section wrap project-story${details.length === 1 ? " project-story-side" : ""}`}>
        {details.length > 0 && (
          <div className="project-details">
            {details.map((_, i) => figure(i + 1, details.length === 1 ? "(max-width: 899px) 94vw, 560px" : "(max-width: 699px) 94vw, 840px"))}
          </div>
        )}
        <div className="project-text">
          {info.sections.map((s) => <div key={s.title.it}><h2>{t(s.title.it, s.title.en)}</h2><p>{t(s.text.it, s.text.en)}</p></div>)}
          <div>
            <h2>{t("Hai un progetto simile?", "Planning something similar?")}</h2>
            <p>{t("Inviaci misure e foto dello spazio: ti rispondiamo entro 24 ore con una valutazione e un preventivo gratuito.", "Send us measurements and photos of the space: we reply within 24 hours with an assessment and a free quote.")}{" "}
              {t("Per capire cosa è possibile, leggi anche ", "To see what is possible, read also about ")}
              {info.alsoServices.map((href, i) => <span key={href}>{i > 0 && t(" e ", " and ")}<Link className="link" href={href}>{t(serviceNames[href].it, serviceNames[href].en)}</Link></span>)}.
            </p>
          </div>
        </div>
      </section>

      <nav className="section band" aria-label={t("Altri lavori", "More work")}>
        <div className="wrap">
          <h2>{t("Altri lavori", "More work")}</h2>
          <ul className="more-work">
            {others.map(({ project: p, info: i }) => (
              <li key={p.slug}><Link href={`/lavori/${p.slug}`}><PhotoView photo={i.photos[0]} decorative sizes="(max-width: 699px) 36vw, 420px" /><span>{t(i.seoTitleIT, i.seoTitleEN)}</span></Link></li>
            ))}
          </ul>
        </div>
      </nav>
      <Contact />
    </main>
    <Footer />
    {lightbox}
  </>;
}
