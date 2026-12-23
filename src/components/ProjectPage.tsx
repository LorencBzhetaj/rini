"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { useLang } from "@/lib/LangContext";
import { findProjectPage, projectPageList, splitCategory } from "@/lib/projectPages";

export default function ProjectPage({ slug }: { slug: string }) {
  const { t } = useLang();
  const entry = findProjectPage(slug);
  if (!entry) return null;
  const { project, info } = entry;
  const catIT = splitCategory(project.catIT);
  const catEN = splitCategory(project.catEN);
  const others = projectPageList().filter((x) => x.project.slug !== slug);

  return <>
    <Navbar />
    <main id="main-content">
      <section className="section" style={{ paddingTop: "9rem" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: ".75rem", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "1.2rem" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>{" › "}
          <Link href="/lavori" style={{ color: "inherit", textDecoration: "none" }}>{t("Lavori", "Work")}</Link>{" › "}
          <span>{t(project.titleIT, project.titleEN)}</span>
        </nav>
        <p className="eyebrow">{t(project.catIT, project.catEN)} · M.B Cartongesso</p>
        <h1 style={{ fontFamily: "var(--font-display), serif", fontSize: "clamp(2.3rem, 5.5vw, 4.4rem)", lineHeight: 1.1, margin: "1rem 0" }}>{t(`${info.seoTitleIT} a ${info.city}`, `${info.seoTitleEN} in ${info.city}`)}</h1>
        <p style={{ maxWidth: "68ch", fontSize: "1.05rem", lineHeight: 1.8 }}>{t(project.descIT, project.descEN)}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "1.5rem", marginTop: "2.5rem" }}>
          {project.media.filter((m) => m.type === "img").map((m) => <figure key={m.src} style={{ margin: 0 }}>
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "var(--charcoal)" }}>
              <Image src={m.src} alt={m.alt || t(project.titleIT, project.titleEN)} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 560px" priority={m.src === project.media[0].src} />
            </div>
            {m.alt && <figcaption style={{ fontSize: ".85rem", color: "var(--text-muted)", marginTop: ".6rem" }}>{m.alt}</figcaption>}
          </figure>)}
        </div>

        <div style={{ maxWidth: "68ch", marginTop: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: ".8rem" }}>{t("Il lavoro in breve", "The project at a glance")}</h2>
          <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: ".5rem 1.5rem", margin: 0 }}>
            <dt style={{ color: "var(--text-muted)" }}>{t("Ambiente", "Space")}</dt><dd style={{ margin: 0 }}>{t(catIT.type, catEN.type)}</dd>
            {catIT.year && <><dt style={{ color: "var(--text-muted)" }}>{t("Anno", "Year")}</dt><dd style={{ margin: 0 }}>{catIT.year}</dd></>}
            <dt style={{ color: "var(--text-muted)" }}>{t("Luogo", "Location")}</dt><dd style={{ margin: 0 }}>{info.city} (Cuneo)</dd>
            <dt style={{ color: "var(--text-muted)" }}>{t("Servizio", "Service")}</dt><dd style={{ margin: 0 }}><Link className="text-link" href={info.service.href}>{t(info.service.it, info.service.en)} →</Link></dd>
          </dl>
          <p style={{ marginTop: "1.5rem" }}>{t("Hai un progetto simile? Inviaci misure e foto dello spazio: ti rispondiamo entro 24 ore con una valutazione e un preventivo gratuito.", "Planning something similar? Send us measurements and photos of the space: we reply within 24 hours with an assessment and a free quote.")}</p>
        </div>

        <nav aria-label={t("Altri lavori", "More work")} style={{ marginTop: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: ".8rem" }}>{t("Altri lavori", "More work")}</h2>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexWrap: "wrap", gap: "0 1.5rem" }}>
            {others.map(({ project: p, info: i }) => <li key={p.slug} style={{ listStyle: "none" }}><Link className="text-link" href={`/lavori/${p.slug}`}>{t(i.seoTitleIT, i.seoTitleEN)} →</Link></li>)}
          </ul>
        </nav>
      </section>
      <Contact />
    </main>
    <Footer />
  </>;
}
