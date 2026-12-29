"use client";
import { useEffect } from "react";
import { useForm } from "@formspree/react";
import { trackLead } from "@/lib/trackLead";

/** The contact form (Formspree) with anonymous counting. Any new form design should use this hook. */
export function useContactForm() {
  const form = useForm("xrejwpvl");
  const [{ succeeded, errors }] = form;

  useEffect(() => {
    if (succeeded) trackLead("form_sent", "contact");
  }, [succeeded]);

  useEffect(() => {
    // Only real delivery failures: a mistyped field is not one.
    if (errors?.getFormErrors().length) trackLead("form_failed", "contact");
  }, [errors]);

  return form;
}
