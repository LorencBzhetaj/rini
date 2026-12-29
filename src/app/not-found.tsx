import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFoundText from "@/components/NotFoundText";

export const metadata: Metadata = {
  title: "Pagina non trovata",
  description: null,
  alternates: { canonical: null },
};

export default function NotFound() {
  return <><Navbar /><main id="main-content"><NotFoundText /></main><Footer /></>;
}
