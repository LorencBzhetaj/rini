import { useLang } from "@/lib/LangContext";
import { whatsappLink } from "@/lib/data";

/** The one main action of the site: ask for a quote on WhatsApp. */
export default function QuoteLink({ placement, className = "button", onClick, label }: { placement: string; className?: string; onClick?: () => void; label?: string }) {
  const { lang, t } = useLang();
  return (
    <a className={className} href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" data-placement={placement} onClick={onClick}>
      {label ?? t("Preventivo su WhatsApp", "Quote on WhatsApp")}
    </a>
  );
}
