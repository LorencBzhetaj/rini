"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ValidationError } from "@formspree/react";
import { useContactForm } from "@/lib/useContactForm";
import { useLang } from "@/lib/LangContext";
import { PHONE, whatsappLink } from "@/lib/data";

export default function Contact() {
  const { lang, t } = useLang();
  const [state, handleSubmit] = useContactForm();
  const [phone, setPhone] = useState("");
  const done = useRef<HTMLDivElement>(null);
  const failed = Boolean(state.errors?.getFormErrors().length);

  useEffect(() => { if (state.succeeded) done.current?.focus(); }, [state.succeeded]);

  // One way to answer is enough: an empty email is left out, so it is not judged as an invalid address.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!String(data.get("email") ?? "").trim()) data.delete("email");
    handleSubmit(data);
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-inner">
        <div className="contact-text">
          <h2>{t("Contatti", "Contact")}</h2>
          <p className="lead">
            {t(
              "Raccontaci la tua idea. Lavoriamo a Busca, Cuneo e nei comuni limitrofi. Ti risponderemo entro 24 ore con una valutazione e un preventivo gratuito.",
              "Tell us about your idea. We work in Busca, Cuneo and nearby towns. We'll respond within 24 hours with an assessment and a free quote."
            )}
          </p>
          <div className="contact-actions">
            <a className="button" href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" data-placement="contact">{t("Scrivici su WhatsApp", "Message us on WhatsApp")}</a>
            <a className="button button-secondary" href={`tel:${PHONE.replace(/\s/g, "")}`} data-placement="contact">{t("Chiama", "Call")} {PHONE}</a>
          </div>
          <dl className="contact-facts">
            <div><dt>{t("Zona operativa", "Service area")}</dt><dd><a className="link" href="https://www.google.com/maps/place/M.B+Cartongesso/data=!4m2!3m1!1s0x0:0xebf65f137d3296ed" target="_blank" rel="noopener noreferrer" aria-label={t("Busca, Cuneo e dintorni, apri su Google Maps", "Busca, Cuneo and nearby areas, open in Google Maps")}>{t("Busca, Cuneo e dintorni", "Busca, Cuneo and nearby areas")}</a></dd></div>
            <div><dt>{t("Risposta in", "Response in")}</dt><dd>{t("Meno di 24 ore", "Under 24 hours")}</dd></div>
            <div><dt>Instagram</dt><dd><a className="link" href="https://www.instagram.com/rino_rinoo" target="_blank" rel="noopener noreferrer">@rino_rinoo</a></dd></div>
          </dl>
        </div>

        <div className="contact-form">
          {state.succeeded ? (
            <div className="form-done" role="status" tabIndex={-1} ref={done}>
              <h3>{t("Messaggio inviato!", "Message sent!")}</h3>
              <p>{t("Ti risponderemo entro 24 ore.", "We'll get back to you within 24 hours.")}</p>
            </div>
          ) : (
            <form action="https://formspree.io/f/xrejwpvl" method="POST" onSubmit={submit}>
              {/* Hidden Formspree helper fields */}
              <input type="hidden" name="_subject" value="Nuova richiesta preventivo — M.B Cartongesso" />
              <input type="hidden" name="_language" value={lang} />

              <div className="field">
                <label htmlFor="name">{t("Nome completo", "Full name")}</label>
                <input id="name" name="name" type="text" required placeholder="Mario Rossi" autoComplete="name" />
                <ValidationError field="name" errors={state.errors} className="field-error" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required={!phone.trim()} aria-describedby="reply-hint" placeholder="mario@email.it" autoComplete="email" />
                  <ValidationError field="email" errors={state.errors} className="field-error" />
                </div>
                <div className="field">
                  <label htmlFor="phone">{t("Telefono", "Phone")}</label>
                  <input id="phone" name="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} aria-describedby="reply-hint" placeholder="+39 000 000 0000" autoComplete="tel" />
                </div>
                <p id="reply-hint" className="form-note">{t("Basta uno dei due: email o telefono.", "Just one of the two is enough: email or phone.")}</p>
              </div>
              <div className="field">
                <label htmlFor="message">{t("Descrivi il progetto", "Describe your project")}</label>
                <textarea
                  id="message" name="message" required rows={5}
                  placeholder={t("Es. Vorrei un controsoffitto con LED in soggiorno, circa 30mq...", "e.g. I'd like a LED drop ceiling in my living room, approx 30sqm...")}
                />
                <ValidationError field="message" errors={state.errors} className="field-error" />
              </div>

              {failed && (
                <div className="form-error" role="alert">
                  <p>{t("L’invio non è stato confermato. Controlla la connessione e riprova, oppure scrivici su WhatsApp.", "Your message was not confirmed. Check your connection and try again, or message us on WhatsApp.")}</p>
                  <ValidationError errors={state.errors} />
                </div>
              )}

              <button type="submit" disabled={state.submitting} className="button">
                {state.submitting ? t("Invio in corso…", "Sending…") : t("Invia richiesta", "Send request")}
              </button>
              <p className="form-note">{t("I tuoi dati sono al sicuro con noi.", "Your data is safe with us.")}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
