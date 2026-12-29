"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import Breadcrumb from "@/components/Breadcrumb";
import PhotoGrid from "@/components/PhotoGrid";
import PhotoView from "@/components/PhotoView";
import QuoteLink from "@/components/QuoteLink";
import { serviceFaqs } from "@/lib/serviceFaqs";
import { serviceDetails } from "@/lib/serviceDetails";
import { projectPageList } from "@/lib/projectPages";
import type { Photo } from "@/lib/photos";
import { useLang } from "@/lib/LangContext";

export interface ServicePageProps {
  badge: string;
  badgeEN: string;
  titleIT: string;
  titleEN: string;
  titleLine2IT: string;
  titleLine2EN: string;
  subtitleIT: string;
  subtitleEN: string;
  descriptionIT: string;
  descriptionEN: string;
  benefitsIT: string[];
  benefitsEN: string[];
  photo: Photo;
  gallery: Photo[];
  serviceName: string;
  relatedServices: { href: string; labelIT: string; labelEN: string }[];
}

export default function ServicePage(props: ServicePageProps) {
  const { t } = useLang();
  const pathname = usePathname();
  const name = t(props.badge, props.badgeEN);
  const details = serviceDetails[props.serviceName] ?? [];
  const faqs = serviceFaqs[props.serviceName] ?? [];
  const projects = projectPageList()
    .filter(({ info }) => info.service.href === pathname || info.alsoServices.includes(pathname))
    .sort((a, b) => Number(b.info.service.href === pathname) - Number(a.info.service.href === pathname));

  // One readable sentence: "Controsoffitti in Cartongesso con LED Integrati a Busca e Cuneo".
  const title = `${t(props.titleIT, props.titleEN)} ${t(props.titleLine2IT, props.titleLine2EN).replace(/\.$/, "")} ${t("a Busca e Cuneo", "in Busca and Cuneo")}`;

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="wrap service-head">
          <div className="service-head-text">
            <Breadcrumb parent={{ href: "/#services", label: t("Servizi", "Services") }} current={name} />
            <h1>{title}</h1>
            <p className="lead">{t(props.subtitleIT, props.subtitleEN)}</p>
            <div className="actions">
              <QuoteLink placement="service" />
              <a className="link" href="#gallery">{t("Vedi le foto", "See the photos")}</a>
            </div>
          </div>
          <div className={props.photo.h > props.photo.w ? "service-head-photo service-head-photo-tall" : "service-head-photo"}>
            <PhotoView photo={props.photo} eager sizes="(max-width: 899px) 94vw, 700px" />
          </div>
        </section>

        <section className="section wrap split">
          <div>
            <h2>{t("Il lavoro nel dettaglio", "The work in detail")}</h2>
            <p>{t(props.descriptionIT, props.descriptionEN)}</p>
            <p><a className="link" href="#contact">{t("Parla con noi del tuo progetto", "Talk to us about your project")}</a></p>
          </div>
          <div>
            <h2>{t("Cosa include", "What's included")}</h2>
            <ul className="plain-list">{props.benefitsIT.map((b, i) => <li key={b}>{t(b, props.benefitsEN[i] ?? b)}</li>)}</ul>
          </div>
        </section>

        <section id="gallery" className="section band">
          <div className="wrap">
            <h2>{t("Esempi realizzati", "Completed examples")}</h2>
            <PhotoGrid photos={props.gallery} title={name} />
          </div>
        </section>

        {details.length > 0 && (
          <section className="section wrap service-details">
            {details.map((d) => <div key={d.hIT}><h2>{t(d.hIT, d.hEN)}</h2><p>{t(d.pIT, d.pEN)}</p></div>)}
          </section>
        )}

        {projects.length > 0 && (
          <section className={`wrap service-projects${details.length ? "" : " section"}`} aria-label={t("Lavori collegati", "Related projects")}>
            {projects.map(({ project, info }) => (
              <article key={project.slug}>
                <Link href={`/lavori/${project.slug}`} tabIndex={-1} aria-hidden="true"><PhotoView photo={info.photos[0]} decorative sizes="(max-width: 699px) 1px, 420px" /></Link>
                <div>
                  <h2>{t(`${info.seoTitleIT} a ${info.city}`, `${info.seoTitleEN} in ${info.city}`)}</h2>
                  <p>{t(project.descIT, project.descEN)}</p>
                  <Link className="link" href={`/lavori/${project.slug}`} aria-label={`${t("Vedi il progetto", "See the project")}: ${t(project.titleIT, project.titleEN)}`}>{t("Vedi il progetto", "See the project")}</Link>
                </div>
              </article>
            ))}
          </section>
        )}

        <section className="section band" aria-labelledby="service-faq-title">
          <div className="wrap split">
            <h2 id="service-faq-title">{t("Domande frequenti", "Frequently asked questions")}</h2>
            <div className="faq">
              {faqs.map((faq) => (
                <details key={faq.qIT}>
                  <summary>{t(faq.qIT, faq.qEN)}</summary>
                  <p>{t(faq.aIT, faq.aEN)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <nav className="section wrap split" aria-label={t("Altri servizi", "Other services")}>
          <h2>{t("Altri servizi", "Other services")}</h2>
          <ul className="other-services">
            {props.relatedServices.map((s) => <li key={s.href}><Link href={s.href}>{t(s.labelIT, s.labelEN)}</Link></li>)}
            <li><Link href="/lavori">{t("Tutti i lavori realizzati", "All completed projects")}</Link></li>
          </ul>
        </nav>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
