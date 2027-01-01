import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/lib/LangContext";
import LeadTracker from "@/components/LeadTracker";
import { OWN_DEVICE_COOKIE } from "@/lib/ownDevice";

const BASE_URL = "https://www.mbcartongesso.com";
const displayFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Cartongessista a Busca e Cuneo | M.B Cartongesso",
    template: "%s | M.B Cartongesso",
  },
  description:
    "Cartongessista a Busca e Cuneo: controsoffitti, pareti divisorie e pareti attrezzate in cartongesso, anche con LED. Preventivo gratuito.",
  authors: [{ name: "M.B Cartongesso" }],
  creator: "M.B Cartongesso",
  publisher: "M.B Cartongesso",
  verification: { other: { "msvalidate.01": "1461B44438278B1E43AE34CFB4C8FC42" } },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: BASE_URL,
    siteName: "M.B Cartongesso",
    title: "Cartongessista a Busca e Cuneo | M.B Cartongesso",
    description:
      "Cartongessista a Busca e Cuneo: controsoffitti, pareti divisorie e pareti attrezzate in cartongesso, anche con LED. Preventivo gratuito.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1269,
        height: 952,
        alt: "M.B Cartongesso — Controsoffitti LED a Busca, Cuneo, Piemonte",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cartongessista a Busca e Cuneo | M.B Cartongesso",
    description:
      "Cartongessista a Busca e Cuneo: controsoffitti, pareti divisorie e pareti attrezzate in cartongesso, anche con LED. Preventivo gratuito.",
    images: ["/images/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon-96x96.png",
  },
  alternates: {
    canonical: BASE_URL,
  },
  other: {
    google: "notranslate",
  },
};

export const viewport: Viewport = {
  themeColor: "#6B4C2A",
  width: "device-width",
  initialScale: 1,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${BASE_URL}/#business`,
  name: "M.B Cartongesso",
  alternateName: "Mr. Cartongesso",
  description:
    "Specialisti in controsoffitti in cartongesso con sistemi LED integrati a Busca e Cuneo. Pareti attrezzate, illuminazione lineare e lavori residenziali e commerciali in Piemonte.",
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo-transparent.png`,
  image: `${BASE_URL}/images/og-image.jpg`,
  telephone: "+393889995326",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Busca",
    addressRegion: "Piemonte",
    postalCode: "12022",
    addressCountry: "IT",
  },
  areaServed: [
    { "@type": "City", name: "Busca" },
    { "@type": "City", name: "Cuneo" },
    { "@type": "State", name: "Piemonte" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servizi Cartongesso",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Controsoffitti LED",
          description:
            "Soffitti in cartongesso a uno o più livelli con strip LED integrate. Luce indiretta, cornici luminose, profili lineari incassati a Busca e Cuneo.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pareti Attrezzate in Cartongesso",
          description:
            "Pareti TV, librerie e pannelli rivestimento con illuminazione LED integrata in Piemonte.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cartongesso Residenziale",
          description:
            "Partizioni interne, contropareti, coibentazione acustica e termica a Busca, Cuneo e provincia.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Illuminazione Lineare LED",
          description:
            "Installazione di profili LED a incasso su soffitti piatti, inclinati o strutturati in Piemonte.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Frame LED Geometrici",
          description:
            "Cornici e forme geometriche a LED per showroom, uffici e spazi residenziali di lusso.",
        },
      },
    ],
  },
  hasMap: "https://maps.google.com/?cid=17002881980493371117",
  sameAs: [
    "https://www.instagram.com/rino_rinoo",
    "https://maps.google.com/?cid=17002881980493371117",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" translate="no" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <head>
        <meta name="google" content="notranslate" />
        {/* Runs before Google Analytics loads: our own browsers are not counted. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(document.cookie.includes("${OWN_DEVICE_COOKIE}=1"))window["ga-disable-G-RD2N0DV1T9"]=true`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-RD2N0DV1T9" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-RD2N0DV1T9');
        `}</Script>
        <a className="skip-link" href="#main-content">Vai al contenuto</a>
        <LeadTracker />
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
