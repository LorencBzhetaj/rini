"use client";
import ServicePage from "@/components/ServicePage";
import { photos } from "@/lib/photos";

export default function Page() {
  return (
    <ServicePage
      badge="Cartongesso Residenziale"
      badgeEN="Residential Plasterboard"
      titleIT="Pareti in cartongesso"
      titleEN="Plasterboard walls"
      titleLine2IT="per la casa."
      titleLine2EN="for the home."
      subtitleIT="Partizioni interne, contropareti e coibentazione acustica e termica per ristrutturazioni residenziali a Busca, Cuneo e nella provincia di Cuneo, in Piemonte. Rifinitura e stucco professionale."
      subtitleEN="Internal partitions, counter-walls and acoustic and thermal insulation for residential renovations in Busca, Cuneo and throughout Piemonte. Professional stucco and finishing."
      descriptionIT="Il cartongesso residenziale è la soluzione più versatile ed efficiente per chi vuole ristrutturare o riorganizzare gli spazi interni. Realizziamo pareti divisorie, contropareti e sistemi di coibentazione acustica e termica con lastre certificate di alta qualità. La rifinitura a stucco e la verniciatura sono eseguite con cura artigianale."
      descriptionEN="Residential plasterboard is the most versatile and efficient solution for those who want to renovate or reorganise interior spaces. We install dividing walls, counter-walls and acoustic and thermal insulation systems using certified high-quality boards. Stucco finishing and painting are carried out with artisanal care."
      benefitsIT={["Pareti divisorie in cartongesso per ridisegnare gli spazi","Contropareti con isolamento acustico e termico certificato","Lastre antiumidità per bagni, cucine e spazi tecnici","Rifinitura a stucco e verniciatura professionale inclusa","Interventi rapidi con minima polvere e disturbo","Soluzioni conformi alle normative vigenti"]}
      benefitsEN={["Dividing walls in plasterboard to redesign spaces","Counter-walls with certified acoustic and thermal insulation","Moisture-resistant boards for bathrooms, kitchens and utility areas","Professional stucco finishing and painting included","Fast work with minimal dust and disruption","Solutions compliant with current regulations"]}
      photo={photos.wallEntrance}
      gallery={[photos.ceilingPanel, photos.kitchenWip, photos.ceilingStairs]}
      serviceName="Cartongesso Residenziale"
      relatedServices={[
        { href: "/controsoffitti-led", labelIT: "Controsoffitti LED", labelEN: "LED Ceilings" },
        { href: "/pareti-attrezzate", labelIT: "Pareti Attrezzate", labelEN: "Feature Walls" },
        { href: "/illuminazione-lineare", labelIT: "Illuminazione Lineare", labelEN: "Linear Lighting" },
        { href: "/frame-led-geometrici", labelIT: "Frame LED Geometrici", labelEN: "Geometric LED Frames" },
      ]}
    />
  );
}
