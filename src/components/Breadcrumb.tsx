import Link from "next/link";
import { useLang } from "@/lib/LangContext";

export default function Breadcrumb({ parent, current }: { parent: { href: string; label: string }; current: string }) {
  const { t } = useLang();
  return (
    <nav className="breadcrumb" aria-label={t("Percorso", "Breadcrumb")}>
      <ol>
        <li><Link href="/">Home</Link></li>
        <li><Link href={parent.href}>{parent.label}</Link></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
