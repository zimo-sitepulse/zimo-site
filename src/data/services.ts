const engineering = [
  {
    slug: "design-og-cad",
    title: "Design og CAD",
    copy: "3D-modeller, kapslinger og tegninger.",
    intro:
      "Vi tegner deler som skal passe sammen og kunne produseres, enten du starter med en skisse eller vil forbedre en eksisterende løsning.",
    deliverables: [
      "3D-modeller og sammenstillinger",
      "Kapslinger, festedeler og mekaniske detaljer",
      "Produksjonstegninger med kritiske mål og toleranser",
    ],
    start: "Send en skisse, en STEP-fil eller et bilde av det som skal passe sammen.",
    icon: "M4 17.5 16 5.5 19 8.5 7 20.5 3 21z M13 8.5l3 3 M6 15.5l3 3",
  },
  {
    slug: "cnc-maskinering",
    title: "CNC-maskinering",
    copy: "Vi klargjør produksjonsfilene og skaffer de maskinerte delene.",
    intro:
      "Vi gjør CAD-modellen klar for maskinering og koordinerer bestillingen. Vi skiller mellom målene som styrer funksjonen og de som ikke trenger å koste ekstra.",
    deliverables: [
      "Produksjonsfiler og tydelige toleransekrav",
      "Gjennomgang av materialvalg og produksjonsvennlighet",
      "Koordinering av produksjon og levering",
    ],
    start:
      "Send STEP-fil, ønsket antall og eventuelle krav til materiale, passform eller overflate.",
    icon: "M3 6h18 M6 6v5h12V6 M10 11v4l2 2 2-2v-4 M4 21h16 M7 21v-3h10v3",
  },
  {
    slug: "sproytestoping",
    title: "Sprøytestøping",
    copy: "Støpeformer, teststøp og plastdeler.",
    intro:
      "Vi utvikler plastdeler og støpeformer med tanke på hvordan delene fylles, tas ut og monteres. Et prøvestøp kan avklare hva som må justeres før neste steg.",
    deliverables: [
      "Gjennomgang av delgeometri og formkonsept",
      "Konstruksjon av støpeform",
      "Oppsett og prøvestøp der det passer prosjektet",
    ],
    start: "Send modell eller skisse, tenkt antall og kravene plastdelen må oppfylle.",
    icon: "M4 6h7v12H4z M13 6h7v12h-7z M8 9h8 M8 15h8 M2 12h2 M20 12h2",
  },
  {
    slug: "3d-printing",
    title: "3D-printing",
    copy: "Prototyper, festedeler og jigger.",
    intro:
      "3D-printing er ofte det enkleste steget fra modell til en fysisk del. Bruk den til å avklare passform eller få en jigg i hånden før du investerer i verktøy.",
    deliverables: [
      "Prototyper for passform og montasje",
      "Jigger, festedeler og mindre serier",
      "Tilpasning av modell for printing",
    ],
    start: "Send STEP eller STL, og si hva delen skal brukes til og hvilke mål som er kritiske.",
    icon: "M12 3 21 8l-9 5-9-5z M3 8v9l9 5 9-5V8 M12 13v9",
  },
] as const;

const electrical = [
  {
    slug: "kretskort",
    title: "Kretskort (PCB)",
    copy: "Skjema, layout og produksjon av kretskort.",
    intro:
      "Vi utvikler kretskort for fysiske produkter, fra skjema og layout til et montert kort som kan testes sammen med resten av produktet.",
    deliverables: [
      "Skjema og PCB-layout",
      "Produksjonsfiler og komponentliste",
      "Koordinering av produksjon og kortmontasje",
    ],
    start:
      "Fortell hvilken funksjon kortet skal ha, hvor mye plass som finnes og hva det skal kobles til.",
    icon: "M4 4h16v16H4z M9 9h6v6H9z M12 4v5 M12 15v5 M4 12h5 M15 12h5",
  },
  {
    slug: "montering-og-test",
    title: "Montering og test",
    copy: "Sammenstilling og funksjonstest av det vi utvikler.",
    intro:
      "Vi setter sammen mekanikk, elektronikk og programvare, og sjekker at funksjonene virker sammen slik vi har avtalt.",
    deliverables: [
      "Sammenstilling og tilkobling",
      "Funksjonstest mot avtalte kriterier",
      "Oversikt over testresultater og eventuelle avvik",
    ],
    start: "Del delene eller tegningene du har, og fortell hva som må fungere før leveranse.",
    icon: "M5 5h14v16H5z M9 5V3h6v2 M8 13l2.5 2.5L16 10",
  },
] as const;

const software = [
  {
    slug: "programvare-og-hmi",
    title: "Programvare og HMI",
    copy: "Firmware, operatørskjermer og webapper.",
    intro:
      "Vi lager programvare som kobler fysisk utstyr til menneskene som bruker det, fra firmware på enheten til et operatørpanel eller en nettleser.",
    deliverables: [
      "Firmware og kommunikasjon med utstyr",
      "Intuitive operatørskjermer (HMI), også for små berøringspaneler",
      "Webapper for oppsett, oversikt og betjening",
    ],
    start:
      "Fortell hvem som skal bruke løsningen, hva de skal gjøre, og hvilket utstyr den skal snakke med.",
    icon: "M3 5h18v12H3z M8 21h8 M12 17v4 M8 9l-2 2 2 2 M16 9l2 2-2 2",
  },
  {
    slug: "sensorer-og-sky",
    title: "Sensorer og sky",
    copy: "Datainnsamling, tilkobling og dashboard.",
    intro:
      "Vi hjelper deg å få målinger fra utstyr inn i en nyttig oversikt. Vi starter med hva du trenger å vite, ikke hvor mange sensorer du kan koble til.",
    deliverables: [
      "Integrasjon av sensorer og datainnsamling",
      "Overføring av målinger fra utstyret",
      "Dashbord for status, målinger og historikk",
    ],
    start: "Fortell hva du vil måle, hvor ofte du trenger det, og hvor du vil se resultatet.",
    icon: "M3 16h3l2-7 3 11 3-14 2 10h5 M3 4h18",
  },
] as const;

export const serviceGroups = [
  {
    slug: "mekanikk-og-produksjon",
    title: "Mekanikk og produksjon",
    intro:
      "Fra idé og 3D-modell til deler som fungerer sammen. Vi utvikler med produksjon, montering og kostnad i tankene.",
    description:
      "Mekanisk produktutvikling i Stavanger: design og CAD, CNC-maskinering, sprøytestøping, støpeformer, prototyper og 3D-printing.",
    start:
      "Send en skisse, en STEP-fil eller et bilde. Fortell hva delen skal gjøre, forventet antall og hva som er kritisk.",
    icon: engineering[0].icon,
    services: engineering,
  },
  {
    slug: "elektronikk",
    title: "Elektronikk",
    intro:
      "Elektronikk utviklet for det fysiske produktet. Vi jobber fra krav og signalliste til kretskort, sammenstilling og funksjonstest.",
    description:
      "PCB-design, skjema, kretskortproduksjon, komponentvalg, montering og funksjonstest i Stavanger.",
    start:
      "Fortell hva elektronikken skal gjøre, hvilke signaler som skal inn og ut, og hvilke krav som gjelder for plass, miljø og grensesnitt.",
    icon: electrical[0].icon,
    services: electrical,
  },
  {
    slug: "software",
    title: "Software",
    intro:
      "Fra firmware og intuitive operatørskjermer (HMI) til skytilkobling og webapper. Vi utvikler software som får fysisk utstyr til å fungere bedre.",
    description:
      "Industriell software i Stavanger: firmware, operatørpaneler og HMI, sensorer, datainnsamling, webapper, skytilkobling og ZiMO Link.",
    start:
      "Fortell hvem som skal bruke løsningen, hva de må se og gjøre, og hvilket utstyr det skal kommunisere med.",
    icon: software[0].icon,
    services: software,
  },
] as const;

export type ServiceGroup = (typeof serviceGroups)[number];
export const serviceHref = (slug: string) => `/tjenester/${slug}/`;
