// Extra copy for the service pages, keyed by serviceName like serviceFaqs.
// Merged from the former /cartongesso-su-misura, /montaggio-cartongesso and /cartongesso-prezzo-al-mq pages (now 301s).
type Detail = { hIT: string; pIT: string; hEN: string; pEN: string };

export const serviceDetails: Record<string, Detail[]> = {
  "Pareti Attrezzate LED": [
    {
      hIT: "Cartongesso su misura: partiamo dalla stanza",
      pIT: "Per una parete TV servono le misure dello schermo e della staffa; per una nicchia, quelle degli oggetti da esporre. Definiamo ingombri e punti luce prima di chiudere la struttura.",
      hEN: "Bespoke drywall: we start with the room",
      pEN: "For a TV wall, we need the screen and bracket dimensions. For a niche, we need the dimensions of the objects it will hold. We plan clearances and lighting before closing the frame.",
    },
    {
      hIT: "Integrare luce e cavi",
      pIT: "Se il progetto include LED, predisponiamo spazi per profili, cablaggi e accesso agli alimentatori. Foto e pianta aiutano a discutere finiture e proporzioni.",
      hEN: "Integrating lighting and cables",
      pEN: "If the project includes LEDs, we plan space for profiles, cables and access to the drivers. Photos and a floor plan help us discuss finishes and proportions.",
    },
  ],
  "Cartongesso Residenziale": [
    {
      hIT: "Montaggio del cartongesso: dal tracciamento alla posa",
      pIT: "Verifichiamo supporti e misure, poi tracciamo la struttura e pianifichiamo passaggi degli impianti e rinforzi. Il tipo di lastra si sceglie in base all’ambiente e alle esigenze del lavoro.",
      hEN: "Drywall installation: from marking out to fitting",
      pEN: "We check the supports and measurements, then mark out the frame and plan service routes and reinforcement. Board types depend on the room and the job requirements.",
    },
    {
      hIT: "Giunti, stuccatura e finitura",
      pIT: "Dopo la posa si trattano giunti e fissaggi. Nel preventivo è utile distinguere la preparazione della superficie dalle finiture successive, come la tinteggiatura.",
      hEN: "Joints, filling and finishing",
      pEN: "After fitting the boards, the joints and fasteners are treated. The quote should distinguish surface preparation from subsequent finishes such as painting.",
    },
    {
      hIT: "Cosa inviare per un preventivo",
      pIT: "Indica il comune, le misure approssimative, il tipo di intervento e la finitura desiderata. Allega foto se disponibili. Contano anche struttura, numero e tipo di lastre, isolamento, altezza e accesso al cantiere.",
      hEN: "What to send for a quote",
      pEN: "Share the town, approximate measurements, type of work and desired finish. Attach photos if available. Framing, number and type of boards, insulation, height and site access matter too.",
    },
  ],
};
