import { serviceMetadata } from "@/lib/serviceMetadata";
export const metadata = serviceMetadata("Illuminazione Lineare LED a Busca e Cuneo", "Illuminazione lineare a Busca e Cuneo: profili LED a incasso in soffitti e pareti in cartongesso, con linee su misura. Preventivo gratuito.", "illuminazione-lineare");
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
