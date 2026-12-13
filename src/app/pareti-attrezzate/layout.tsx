import { serviceMetadata } from "@/lib/serviceMetadata";
export const metadata = serviceMetadata("Pareti Attrezzate con LED a Busca e Cuneo", "Pareti attrezzate in cartongesso a Busca e Cuneo: pareti TV, librerie e nicchie su misura con illuminazione LED integrata. Preventivo gratuito.", "pareti-attrezzate");
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
