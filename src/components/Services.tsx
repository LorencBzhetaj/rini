"use client";
import Link from "next/link";
import { useLang } from "@/lib/LangContext";
import { services } from "@/lib/data";
import { photos } from "@/lib/photos";
import PhotoView from "./PhotoView";

const paths = ["controsoffitti-led", "pareti-attrezzate", "frame-led-geometrici", "cartongesso-residenziale", "illuminazione-lineare"];

export default function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="section band">
      <div className="wrap services">
        <div className="services-intro">
          <h2>{t("Servizi", "Services")}</h2>
          <p>{t("Dai controsoffitti alle pareti attrezzate: cartongesso e LED per interni a Busca, Cuneo e in Piemonte.", "From ceilings to feature walls: drywall and LED lighting for interiors in Busca, Cuneo and Piemonte.")}</p>
          <div className="services-photo"><PhotoView photo={photos.wallMarble} sizes="(max-width: 999px) 1px, 420px" /></div>
        </div>
        <div>
          <ul className="service-list">
            {services.map((service, index) => (
              <li key={paths[index]}>
                <h3><Link href={`/${paths[index]}`}>{t(service.titleIT, service.titleEN)}</Link></h3>
                <div>
                  <p>{t(service.descIT, service.descEN)}</p>
                  <ul className="service-items">{service.items.map((item) => <li key={item.it}>{t(item.it, item.en)}</li>)}</ul>
                </div>
              </li>
            ))}
          </ul>
          <p className="service-links">
            {t("Approfondisci: ", "Read more: ")}
            <Link className="link" href="/pareti-attrezzate">{t("cartongesso su misura", "bespoke drywall")}</Link>{", "}
            <Link className="link" href="/cartongesso-residenziale">{t("montaggio del cartongesso", "drywall installation")}</Link>{", "}
            <Link className="link" href="/lavori">{t("lavori realizzati a Busca", "completed projects in Busca")}</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
