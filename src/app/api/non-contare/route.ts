import { OWN_DEVICE_COOKIE } from "@/lib/ownDevice";

// Opened once on the owner's and developer's own browsers so their visits and clicks are not counted.
// The cookie comes from the server because Safari drops script-written storage after a week.
// "?conta=1" turns counting back on.
const MAX_AGE = 400 * 24 * 60 * 60;

const page = (title: string, text: string, link: string, label: string) => `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${title}</title></head>
<body style="font:18px/1.5 system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;color:#2b2118">
<h1 style="font-size:1.6rem">${title}</h1><p>${text}</p>
<p><a href="/" style="color:#6b4c2a">Hap faqen</a></p>
<p><a href="${link}" style="color:#6b4c2a">${label}</a></p></body></html>`;

export function GET(request: Request) {
  const count = new URL(request.url).searchParams.get("conta") === "1";
  const html = count
    ? page("Kjo pajisje numërohet përsëri", "Vizitat dhe klikimet nga ky browser do të numërohen si të çdo vizitori.", "/api/non-contare", "Mos e numëro këtë pajisje")
    : page("Kjo pajisje nuk numërohet më", "Vizitat dhe klikimet nga ky browser nuk shkojnë më te Analytics dhe te paneli.", "/api/non-contare?conta=1", "Numëroje përsëri");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      "Set-Cookie": `${OWN_DEVICE_COOKIE}=1; Path=/; Max-Age=${count ? 0 : MAX_AGE}; SameSite=Lax; Secure`,
    },
  });
}
