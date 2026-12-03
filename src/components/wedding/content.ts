// Testi della lavagna per il matrimonio a Villa Teloni (14 luglio 2027).
// Fonte: call del 2026-12-02 (Wispr Flow «Marche Villa Wedding Florals») + risposte di Nicola
// dello stesso giorno. Nessuna cifra inventata: ogni data e numero viene da li'.

export type Lang = "en" | "it";

export type StepKind = "list" | "meet" | "quote" | "preorder" | "order" | "arrive" | "delivery" | "event";

export type Step = {
  kind: StepKind;
  iso: string; // data di riferimento (il giorno va nel pallino)
  when: string;
  title: string;
  body: string;
};

export type Copy = {
  htmlLang: string;
  switchLabel: string;
  print: string;
  eyebrow: string;
  title: [string, string, string]; // prima, evidenziata, dopo
  intro: string;
  facts: string;
  meetTile: { month: string; weekday: string };
  waText: string;
  mailSubject: string;
  rule: { title: string; body: string };
  boardTitle: string;
  phaseBefore: string;
  phaseJuly: string;
  villaNote: string;
  nowLabel: string;
  doneLabel: string;
  steps: Step[];
  needTitle: string;
  needIntro: string;
  needs: { what: string; detail: string; by: string }[];
  knowTitle: string;
  knows: { title: string; body: string }[];
  meetTitle: string;
  meetWhen: string;
  meetBody: string;
  meetFallback: string;
  maps: string;
  whatsapp: string;
  vat: string;
  footer: string;
};

export const COPY: Record<Lang, Copy> = {
  en: {
    htmlLang: "en",
    switchLabel: "Language",
    print: "Print or save as PDF",
    eyebrow: "Wedding · Villa Teloni",
    title: ["The flower plan for ", "14 July 2027", ""],
    intro: "When to decide, when we order, when the flowers arrive, and what we need from you.",
    facts:
      "Wedding on Wednesday 14 July 2027 at Villa Teloni, about 50 guests. Our warehouse is about an hour's drive from the villa.",
    meetTile: { month: "Dec", weekday: "Fri" },
    waText: "Hi Flowerex, about the wedding at Villa Teloni on 14 July 2027: ",
    mailSubject: "Wedding at Villa Teloni, 14 July 2027",
    rule: {
      title: "Plan ahead.",
      body:
        "Cut flowers are bought week by week at the Dutch flower auction, and the most special varieties fly in from South America. The sooner we know what you want, the more we can find, and special flowers ordered ahead get a better price.",
    },
    boardTitle: "The timeline",
    phaseBefore: "From now to June",
    phaseJuly: "The last ten days",
    villaNote:
      "The couple is at the villa from Saturday 10 or Sunday 11 July, so the flowers can arrive in the days before the wedding.",
    nowLabel: "You are here",
    doneLabel: "Mark as done",
    steps: [
      {
        kind: "list",
        iso: "2026-12-02",
        when: "Now · December 2026",
        title: "Send us your list of varieties",
        body:
          "We check what will be in season in July and give you a price range, based on last July's prices.",
      },
      {
        kind: "meet",
        iso: "2026-12-11",
        when: "Friday 11 December 2026",
        title: "We meet at the warehouse",
        body: "Around 2:45-3:00 pm in Agugliano. A coffee and we go through your list together.",
      },
      {
        kind: "quote",
        iso: "2027-06-23",
        when: "23-30 June 2027",
        title: "Final quantities and the real quote",
        body:
          "Prices change every week at the auction, so a real quote is only possible 2 to 3 weeks before. We need the number of stems for each variety.",
      },
      {
        kind: "preorder",
        iso: "2027-07-05",
        when: "Monday 5 July 2027",
        title: "Last day for special flowers",
        body:
          "Garden roses, special roses, some hydrangeas. Most of them come from South America and must be pre-ordered.",
      },
      {
        kind: "order",
        iso: "2027-07-09",
        when: "Friday 9 July 2027",
        title: "The order closes",
        body: "We place the order in Holland and the truck leaves the same day.",
      },
      {
        kind: "arrive",
        iso: "2027-07-11",
        when: "Sunday 11 July 2027",
        title: "The flowers reach our warehouse",
        body: "They wait in our cold room until delivery.",
      },
      {
        kind: "delivery",
        iso: "2027-07-12",
        when: "Monday 12 or Tuesday 13 July",
        title: "Delivery to the villa, or pickup",
        body:
          "We pick the day based on when you start setting up, so the flowers are as fresh as possible.",
      },
      {
        kind: "event",
        iso: "2027-07-14",
        when: "Wednesday 14 July 2027",
        title: "The wedding",
        body: "Villa Teloni.",
      },
    ],
    needTitle: "What we need from you",
    needIntro: "Five things, and when we need them. The earlier, the better.",
    needs: [
      {
        what: "Your list of varieties and colours",
        detail: "Even a first draft: we tell you what is in season in July and give you a price range.",
        by: "Now, ideally before 11 December",
      },
      {
        what: "Stems per variety",
        detail: "The quantities we need for the real quote and to plan the transport.",
        by: "23-30 June 2027",
      },
      {
        what: "Your yes on the special flowers",
        detail: "Garden roses, special roses, some hydrangeas: they are pre-ordered from South America.",
        by: "Monday 5 July 2027",
      },
      {
        what: "When you start setting up",
        detail: "Day and time: we plan the delivery around it, so the flowers arrive fresh.",
        by: "By Friday 9 July 2027",
      },
      {
        what: "Delivery or pickup",
        detail: "If we deliver to the villa: name and phone number of the person who receives the flowers.",
        by: "By Friday 9 July 2027",
      },
    ],
    knowTitle: "Good to know",
    knows: [
      {
        title: "Cut flowers only",
        body: "We don't supply accessories or plants: for those you need another supplier.",
      },
      {
        title: "The design is yours",
        body:
          "Palette and flower mix come from you and the couple. We tell you what is in season, what is available and what it costs.",
      },
      {
        title: "Where the flowers come from",
        body:
          "Almost always from the Dutch auction, so availability is about the same all over Europe. Special varieties come from South America in 90% of cases.",
      },
      {
        title: "How prices work",
        body:
          "Prices move every week at the auction. Today we can give you a range, the real quote comes 2 to 3 weeks before. July is usually a quiet month.",
      },
      {
        title: "Delivery",
        body:
          "Our truck covers 50-60 km around the warehouse; further away, delivery depends on the quantity. For a large order we can organise delivery to the villa, for a small one we add the transport cost. Pickup at the warehouse is always possible.",
      },
    ],
    meetTitle: "See you on Friday 11 December",
    meetWhen: "Friday 11 December 2026 · around 2:45-3:00 pm",
    meetBody: "At our warehouse, about an hour from Villa Teloni. Bring your list, even a rough one.",
    meetFallback: "If Friday doesn't work, write to us on WhatsApp and we'll find another time.",
    maps: "Open in Maps",
    whatsapp: "WhatsApp",
    vat: "VAT no.",
    footer: "Flowerex · Wholesale cut flowers",
  },

  it: {
    htmlLang: "it",
    switchLabel: "Lingua",
    print: "Stampa o salva in PDF",
    eyebrow: "Matrimonio · Villa Teloni",
    title: ["Il piano dei fiori per il ", "14 luglio 2027", ""],
    intro: "Quando decidere, quando ordiniamo, quando arrivano i fiori, e cosa ci serve da te.",
    facts:
      "Matrimonio mercoledì 14 luglio 2027 a Villa Teloni, una cinquantina di invitati. Il nostro magazzino è a circa un'ora di strada dalla villa.",
    meetTile: { month: "Dic", weekday: "Ven" },
    waText: "Ciao Flowerex, per il matrimonio a Villa Teloni del 14 luglio 2027: ",
    mailSubject: "Matrimonio a Villa Teloni, 14 luglio 2027",
    rule: {
      title: "Gioca d'anticipo.",
      body:
        "I fiori recisi si comprano settimana per settimana all'asta olandese, e le varietà più particolari arrivano in aereo dal Sud America. Prima sappiamo cosa ti serve, più cose troviamo, e i fiori speciali ordinati in anticipo hanno un prezzo migliore.",
    },
    boardTitle: "La timeline",
    phaseBefore: "Da adesso a giugno",
    phaseJuly: "Gli ultimi dieci giorni",
    villaNote:
      "Gli sposi sono in villa da sabato 10 o domenica 11 luglio: i fiori possono arrivare nei giorni prima del matrimonio.",
    nowLabel: "Sei qui",
    doneLabel: "Segna come fatto",
    steps: [
      {
        kind: "list",
        iso: "2026-12-02",
        when: "Adesso · dicembre 2026",
        title: "Mandaci l'elenco delle varietà",
        body:
          "Verifichiamo cosa sarà di stagione a luglio e ti diamo una forbice di prezzo, sullo storico dello scorso luglio.",
      },
      {
        kind: "meet",
        iso: "2026-12-11",
        when: "Venerdì 11 dicembre 2026",
        title: "Ci conosciamo in magazzino",
        body: "Verso le 14:45-15:00 ad Agugliano. Un caffè e guardiamo insieme il tuo elenco.",
      },
      {
        kind: "quote",
        iso: "2027-06-23",
        when: "23-30 giugno 2027",
        title: "Quantità definitive e preventivo vero",
        body:
          "I prezzi cambiano ogni settimana all'asta: il preventivo vero si fa solo 2-3 settimane prima. Ci servono gli steli per ogni varietà.",
      },
      {
        kind: "preorder",
        iso: "2027-07-05",
        when: "Lunedì 5 luglio 2027",
        title: "Ultimo giorno per i fiori speciali",
        body:
          "Rose garden, rose particolari, alcune ortensie. Arrivano quasi tutti dal Sud America e vanno preordinati.",
      },
      {
        kind: "order",
        iso: "2027-07-09",
        when: "Venerdì 9 luglio 2027",
        title: "Si chiude l'ordine",
        body: "Ordiniamo in Olanda e il camion parte lo stesso giorno.",
      },
      {
        kind: "arrive",
        iso: "2027-07-11",
        when: "Domenica 11 luglio 2027",
        title: "I fiori arrivano in magazzino",
        body: "Restano nella nostra cella frigorifera fino alla consegna.",
      },
      {
        kind: "delivery",
        iso: "2027-07-12",
        when: "Lunedì 12 o martedì 13 luglio",
        title: "Consegna in villa, o ritiro",
        body:
          "Il giorno lo fissiamo su quando inizi l'allestimento, così i fiori arrivano il più freschi possibile.",
      },
      {
        kind: "event",
        iso: "2027-07-14",
        when: "Mercoledì 14 luglio 2027",
        title: "Il matrimonio",
        body: "Villa Teloni.",
      },
    ],
    needTitle: "Cosa ci serve da te",
    needIntro: "Cinque cose, e quando ci servono. Prima arrivano, meglio è.",
    needs: [
      {
        what: "L'elenco delle varietà e dei colori",
        detail: "Anche una prima bozza: ti diciamo cosa è di stagione a luglio e ti diamo una forbice di prezzo.",
        by: "Adesso, meglio se prima dell'11 dicembre",
      },
      {
        what: "Gli steli per ogni varietà",
        detail: "Le quantità che ci servono per il preventivo vero e per organizzare il trasporto.",
        by: "23-30 giugno 2027",
      },
      {
        what: "Il via libera sui fiori speciali",
        detail: "Rose garden, rose particolari, alcune ortensie: si preordinano dal Sud America.",
        by: "Lunedì 5 luglio 2027",
      },
      {
        what: "Quando inizi l'allestimento",
        detail: "Giorno e ora: ci regoliamo la consegna, così i fiori arrivano freschi.",
        by: "Entro venerdì 9 luglio 2027",
      },
      {
        what: "Consegna o ritiro",
        detail: "Se consegniamo in villa: nome e telefono di chi riceve i fiori.",
        by: "Entro venerdì 9 luglio 2027",
      },
    ],
    knowTitle: "Da sapere",
    knows: [
      {
        title: "Solo fiori recisi",
        body: "Non trattiamo accessori né piante: per quelli serve un altro fornitore.",
      },
      {
        title: "Il progetto è tuo",
        body:
          "Palette e mix di fiori li decidete tu e gli sposi. Noi ti diciamo cosa è di stagione, cosa si trova e quanto costa.",
      },
      {
        title: "Da dove arrivano i fiori",
        body:
          "Quasi sempre dall'asta olandese, quindi la disponibilità è più o meno la stessa in tutta Europa. Le varietà particolari, nel 90% dei casi, arrivano dal Sud America.",
      },
      {
        title: "Come funzionano i prezzi",
        body:
          "I prezzi si muovono ogni settimana all'asta. Oggi possiamo darti una forbice, il preventivo vero arriva 2-3 settimane prima. Di solito luglio è un mese tranquillo.",
      },
      {
        title: "Consegna",
        body:
          "Il nostro camion gira in un raggio di 50-60 km dal magazzino; più lontano, la consegna dipende dalla quantità. Per un ordine grande possiamo organizzare la consegna in villa, per uno piccolo aggiungiamo il costo del trasporto. Il ritiro in magazzino è sempre possibile.",
      },
    ],
    meetTitle: "Ci vediamo venerdì 11 dicembre",
    meetWhen: "Venerdì 11 dicembre 2026 · verso le 14:45-15:00",
    meetBody: "Nel nostro magazzino, a circa un'ora da Villa Teloni. Porta il tuo elenco, anche se è ancora grezzo.",
    meetFallback: "Se venerdì non va bene, scrivici su WhatsApp e troviamo un altro momento.",
    maps: "Apri in Maps",
    whatsapp: "WhatsApp",
    vat: "P.IVA",
    footer: "Flowerex · Ingrosso fiori recisi",
  },
};
