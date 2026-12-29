import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceMetadata } from "@/lib/serviceMetadata";
import { findProjectPage, projectPageList } from "@/lib/projectPages";
import ProjectPage from "@/components/ProjectPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPageList().map(({ project }) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = findProjectPage(slug);
  if (!entry) return {};
  const { project, info } = entry;
  const firstSentence = project.descIT.split(". ")[0].replace(/\.?$/, ".");
  return serviceMetadata(info.metaTitleIT ?? `${info.seoTitleIT} a ${info.city}`, `${firstSentence} Lavoro realizzato a ${info.city} da M.B Cartongesso.`, `lavori/${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!findProjectPage(slug)) notFound();
  return <ProjectPage slug={slug} />;
}
