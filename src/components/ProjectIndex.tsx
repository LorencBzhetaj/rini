"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { useLang } from "@/lib/LangContext";
import { projectPageList } from "@/lib/projectPages";

export default function ProjectIndex() {
  const { t } = useLang();
  return <>
    <Navbar />
    <main id="main-content">
      <section className="section" style={{ paddingTop: "9rem" }}>
        <p className="eyebrow">M.B Cartongesso · Busca e Cuneo</p>
        <h1 style={{ fontFamily: "var(--font-display), serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1.1, margin: "1rem 0" }}>{t("Lavori realizzati in cartongesso", "Completed drywall projects")}</h1>
        <p style={{ maxWidth: "68ch" }}>{t("Da oltre 10 anni e con più di 200 progetti realizzati: ecco alcuni lavori in cartongesso e LED realizzati a Busca, con foto e dettagli.", "Over 10 years and more than 200 completed projects: here are some of our drywall and LED projects in Busca, with photos and details.")}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "1.8rem", marginTop: "2.5rem" }}>
          {projectPageList().map(({ project, info }) => <article key={project.slug}>
            <Link href={`/lavori/${project.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "var(--charcoal)" }}>
                <Image src={project.coverImage} alt={t(info.seoTitleIT, info.seoTitleEN)} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 400px" />
              </div>
              <p className="eyebrow" style={{ marginTop: ".9rem" }}>{info.city} · {t(project.catIT, project.catEN)}</p>
              <h2 style={{ fontSize: "1.3rem", margin: ".3rem 0" }}>{t(info.seoTitleIT, info.seoTitleEN)} →</h2>
            </Link>
          </article>)}
        </div>
        <p style={{ marginTop: "2.5rem" }}><Link className="text-link" href="/#services">{t("Scopri tutti i servizi in cartongesso", "Explore all drywall services")} →</Link></p>
      </section>
      <Contact />
    </main>
    <Footer />
  </>;
}
