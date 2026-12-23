const engineering = [
  {
    slug: "design-og-cad",
    title: "Produktdesign og CAD",
    copy: "Konstruksjon, beregninger, materialvalg og produksjonstegninger.",
    intro:
      "Vi utvikler fysiske produkter og mekaniske løsninger, fra en tidlig skisse til konstruksjon som er klar for produksjon. Vi tar ansvar for mekanisk design, beregninger, materialvalg, kritiske mål og toleranser innenfor det avtalte omfanget. Målet er en del som fungerer, kan monteres og kan produseres kostnadseffektivt.",
    deliverables: [
      "Konseptutvikling, 3D-modeller og sammenstillinger",
      "Dimensjonering, beregninger og materialvalg",
      "Produksjonsvennlig design (DFM), passform og toleranser",
      "Produksjonstegninger, STEP-filer og koordinering frem til ferdig del",
    ],
    examples: [
      "Nye produkter og prototyper",
      "Kapslinger, festedeler og mekanismer",
      "Redesign for å redusere kostnad eller forenkle produksjon",
    ],
    start:
      "Send skisse, bilde, krav eller eksisterende CAD-filer. Vi avklarer belastninger, miljø, grensesnitt, volum og kritiske mål før vi konstruerer.",
    icon: "M4 17.5 16 5.5 19 8.5 7 20.5 3 21z M13 8.5l3 3 M6 15.5l3 3",
  },
  {
    slug: "cnc-maskinering",
    title: "CNC-maskinering",
    copy: "Design og levering av presise, maskinerte deler.",
    intro:
      "Vi leverer ferdig maskinerte deler basert på egne eller kundens CAD-modeller. Verdien ligger i å gjøre konstruksjonen produksjonsklar: valg av produksjonsmetode, materialer, toleranser, geometri og overflatekrav. Vi koordinerer selve produksjonen, slik at kunden får én kontakt fra tegning til ferdig del.",
    deliverables: [
      "Fresede og dreide deler i metaller og teknisk plast, etter prosjektets behov",
      "Produksjonsfiler, tegningsgjennomgang og toleranseavklaring",
      "Valg av materiale og aktuelle overflatebehandlinger",
      "Koordinering av bestilling, kvalitetskrav og levering",
    ],
    examples: [
      "Presisjonsdeler og sammenstillinger",
      "Kapslinger, braketter, akslinger og adaptere",
      "Enkeltdeler, prototyper og serier etter avtale",
    ],
    start:
      "Har du ferdig STEP-fil og tegning? Send dem med antall og krav. Vi kan også ta konstruksjonen fra bunnen av.",
    icon: "M3 6h18 M6 6v5h12V6 M10 11v4l2 2 2-2v-4 M4 21h16 M7 21v-3h10v3",
  },
  {
    slug: "sproytestoping",
    title: "Sprøytestøping",
    copy: "Plastdel, støpeform, prøvestøp og ferdige produkter.",
    intro:
      "Vi tilbyr hele prosessen fra design av plastdelen og konstruksjon av støpeform til prøvestøp, justeringer og produksjon. Vi har eget utstyr for sprøytestøping, og tilpasser form og prosess til plastmateriale, delgeometri, funksjon og ønsket produksjonsvolum.",
    deliverables: [
      "Materialvalg og optimalisering av plastdel for sprøytestøping",
      "Konstruksjon av støpeform, inkludert delingsplan, innløp og utstøting",
      "Koordinering av produksjon av støpeform",
      "Oppsett, prøvestøp, måling og justering av formen",
      "Produksjon av ferdige plastdeler etter avtalt kapasitet og krav",
    ],
    examples: [
      "Nye plastprodukter med egen støpeform",
      "Støping rundt innsatser og integrerte komponenter",
      "Prototypeformer og overgang til serieproduksjon",
    ],
    start:
      "Send en CAD-modell, skisse eller eksisterende plastdel, samt krav til materiale, funksjon og forventet antall. Vi kan utvikle formen selv om deldesignet allerede er ferdig.",
    icon: "M4 6h7v12H4z M13 6h7v12h-7z M8 9h8 M8 15h8 M2 12h2 M20 12h2",
  },
  {
    slug: "3d-printing",
    title: "3D-printing",
    copy: "Produksjonsoptimalisert design og funksjonelle FDM-deler.",
    intro:
      "Vi designer for 3D-printing, ikke bare skriver ut en eksisterende modell. Geometri, orientering, materialvalg og monteringsgrensesnitt tilpasses for å gi en praktisk, kostnadseffektiv del. Med egen FDM-printer kan vi raskt produsere og iterere på deler før valg av endelig produksjonsmetode.",
    deliverables: [
      "Design og optimalisering for additiv produksjon",
      "Funksjonelle prototyper, pasningsmodeller og testdeler",
      "Jigger, holdere, braketter og kapslinger",
      "Produksjon av printede deler og mindre serier etter avtale",
    ],
    examples: [
      "Test av passform før CNC eller støpeform",
      "Funksjonelle reservedeler og montasjeverktøy",
      "Iterasjon av kapslinger til elektronikk",
    ],
    start:
      "Send ønsket funksjon, CAD-modell eller tegning, og avklar hvilke belastninger, mål og miljøkrav delen må tåle.",
    icon: "M12 3 21 8l-9 5-9-5z M3 8v9l9 5 9-5V8 M12 13v9",
  },
] as const;

const electrical = [
  {
    slug: "kretskort",
    title: "Kretskort (PCB)",
    copy: "Komplett kretskortutvikling, industrielle I/O, sensorer og kommunikasjon.",
    intro:
      "Vi utvikler komplette kretskort fra kravspesifikasjon til ferdig montert og funksjonstestet elektronikk. Vi spesialiserer oss på robuste industrielle løsninger med digitale og analoge I/O, styring, sensorer og kommunikasjon. Vi utvikler maskinvare, firmware og grensesnitt som en helhet.",
    deliverables: [
      "Kravspesifikasjon, systemarkitektur og komponentvalg",
      "Kretsskjema, PCB-layout og produksjonsfiler",
      "Strømforsyning, sensorgrensesnitt og industrielle digitale og analoge I/O",
      "Kablet kommunikasjon og integrasjon av LTE/5G der det passer",
      "Kortproduksjon, komponentmontasje, oppstart og funksjonstest",
      "Firmware til mikrokontroller og dokumentasjon etter avtale",
    ],
    examples: [
      "Spesialtilpassede I/O- og styringskort",
      "Sensor- og datainnsamlingssystemer",
      "Kommunikasjonsenheter for industrielt utstyr",
    ],
    start:
      "Fortell hva elektronikken skal gjøre, hvilke signaler og forsyninger den skal håndtere, samt plass-, miljø- og kommunikasjonskrav.",
    icon: "M4 4h16v16H4z M9 9h6v6H9z M12 4v5 M12 15v5 M4 12h5 M15 12h5",
  },
  {
    slug: "montering-og-test",
    title: "Montering, integrasjon og test",
    copy: "Komplette, robuste elektroniske produkter med kapsling og kabling.",
    intro:
      "Vi utvikler og leverer komplette elektroniske produkter, ikke bare kretskort. Kapsling, kontakter, kabling, elektronikk og software tilpasses hverandre, med funksjon og krevende industrielle miljøer i tankene. Vi kan også feilsøke, redesigne og erstatte eksisterende løsninger.",
    deliverables: [
      "Mekanisk og elektrisk systemdesign, kapslinger og monteringsløsninger",
      "Kontakter, kabling, ledningsføring og sammenstilling",
      "Vurdering av miljø, elektromagnetisk støy, forsyning og grensesnitt",
      "Oppstart, feilsøking og funksjonstest mot avtalte kriterier",
      "Dokumentasjon av leveransen, testresultater og eventuelle avvik",
      "Redesign og erstatning av elektronikk som ikke lenger passer behovet",
    ],
    examples: [
      "Robuste operatør- og kontrollbokser",
      "Komplette sensor- og kommunikasjonsenheter",
      "Modernisering eller erstatning av eldre elektronikk",
    ],
    start:
      "Beskriv funksjon og miljø, eventuelt eksisterende feil og mekaniske grensesnitt. Vi avklarer hva som skal testes og dokumenteres.",
    icon: "M5 5h14v16H5z M9 5V3h6v2 M8 13l2.5 2.5L16 10",
  },
] as const;

const software = [
  {
    slug: "programvare-og-hmi",
    title: "Lokal styring og HMI",
    copy: "Skreddersydd Windows- og Linux-software for styring og overvåking.",
    intro:
      "Vi utvikler lokale applikasjoner for styring, overvåking og betjening av industrielt utstyr på Windows, Linux og andre relevante plattformer. Operatørskjermene (HMI) utformes etter utstyret, brukerens oppgaver og skjermens størrelse. Vi kan både lage nye systemer og modernisere eksisterende grensesnitt.",
    deliverables: [
      "Lokale applikasjoner med skreddersydd styring, status og alarmvisning",
      "Touchvennlige HMI-er uten nødvendig scrolling på operatørpanelet",
      "Kommunikasjon med utstyr via blant annet Modbus TCP/RTU, CAN, Ethernet, RS-485 og RS-232",
      "Datainnsamling, visualisering og diagnostikk",
      "Integrasjon mot eksisterende systemer og mulighet for tilkobling til ZiMO Link",
      "Installasjonspakker, vedlikehold og videreutvikling etter avtale",
    ],
    examples: [
      "Nye operatørpaneler for maskiner og kontrollsystemer",
      "Modernisering av eldre HMI på eksisterende utstyr",
      "Lokal styringssoftware med mulighet for godkjent fjernstyring",
    ],
    start:
      "Send gjerne skjermbilder av dagens HMI, skjermstørrelse, plattform, ønskede funksjoner og tilgjengelig signal- eller protokollbeskrivelse.",
    icon: "M3 5h18v12H3z M8 21h8 M12 17v4 M8 9l-2 2 2 2 M16 9l2 2-2 2",
  },
  {
    slug: "firmware",
    title: "Firmware til mikrokontrollere",
    copy: "Innebygd styring, industriell I/O, signalbehandling og kommunikasjon.",
    intro:
      "Vi utvikler firmware primært til spesialtilpassede kretskort vi selv konstruerer, med STM32 som en sentral plattform og andre mikrokontrollere når det passer oppgaven. Maskinvare og firmware utvikles sammen for å få et robust, testbart elektronisk produkt.",
    deliverables: [
      "Firmware for STM32 og andre relevante mikrokontrollere",
      "Digitale og analoge innganger og utganger, datainnsamling og signalbehandling",
      "Sensorintegrasjon og kommunikasjon med eksternt utstyr",
      "Protokoller, feilhåndtering og diagnostikk tilpasset systemkravene",
      "Oppstart, feilsøking og funksjonstest på faktisk maskinvare",
      "Versjonering, vedlikehold og oppdateringer etter avtale",
    ],
    examples: [
      "Innebygd styring på egne industrielle kretskort",
      "Sensorgrensesnitt og målemottak",
      "Kommunikasjonskort og lokale I/O-enheter",
    ],
    start:
      "Beskriv funksjon, signaler og kommunikasjonsbehov. Hvis du allerede har maskinvare, send skjema, mikrokontrollerinformasjon og tilgjengelig dokumentasjon.",
    icon: "M4 4h16v16H4z M9 9h6v6H9z M12 1v3 M12 20v3 M1 12h3 M20 12h3",
  },
] as const;

export const serviceGroups = [
  {
    slug: "mekanikk-og-produksjon",
    title: "Mekanikk og produksjon",
    intro:
      "Produktdesign er kjernen i det vi gjør. Vi tar ansvar for mekanisk konstruksjon, beregninger, materialvalg og produksjonsgrunnlag, og leverer ferdige deler gjennom CNC-maskinering, sprøytestøping eller 3D-printing når det passer produktet.",
    description:
      "Produktdesign og CAD i Stavanger: mekaniske beregninger, materialvalg, toleranser, CNC-maskinering, støpeformdesign, sprøytestøping og 3D-printing.",
    start:
      "Send en skisse, modell eller et eksisterende produkt. Vi avklarer funksjon, belastninger, miljø, produksjonsvolum og budsjett.",
    icon: engineering[0].icon,
    services: engineering,
  },
  {
    slug: "elektronikk",
    title: "Elektronikk",
    intro:
      "Vi utvikler robuste industrielle elektroniske produkter, fra komponentvalg og PCB-design til ferdig montert system med kapsling, kabling, firmware og funksjonstest. Vi har særlig fokus på industriell I/O, styring, sensorer og kommunikasjon.",
    description:
      "Industriell elektronikkutvikling i Stavanger: kretskort og PCB-design, industrielle I/O, sensorer, LTE/5G, firmware, kapsling, kabling, montering og funksjonstest.",
    start:
      "Fortell hva elektronikken skal gjøre, hvilke signaler som skal inn og ut, og hvilke krav som gjelder for plass, miljø og grensesnitt.",
    icon: electrical[0].icon,
    services: electrical,
  },
  {
    slug: "software",
    title: "Software",
    intro:
      "Vi utvikler skreddersydd lokal styringssoftware og HMI for Windows, Linux og annet relevant utstyr. Vi kombinerer firmware på kretskort med industriell kommunikasjon, lokale applikasjoner og integrasjon mot ZiMO Link for fjernovervåking og fjernstyring der det er avtalt.",
    description:
      "Industriell software i Stavanger: Windows- og Linux-applikasjoner, operator-HMI, Modbus TCP/RTU, CAN, Ethernet, RS-485, RS-232, STM32-firmware og ZiMO Link.",
    start:
      "Fortell hvem som skal bruke løsningen, hvilke funksjoner operatøren trenger og hvilket utstyr, signaler og protokoller den skal kommunisere med.",
    icon: software[0].icon,
    services: software,
  },
] as const;

export type ServiceGroup = (typeof serviceGroups)[number];
export const serviceHref = (slug: string) => `/tjenester/${slug}/`;

export const serviceNavItems = (group: ServiceGroup): { title: string; slug: string }[] =>
  group.slug === "software"
    ? [
        { title: software[0].title, slug: software[0].slug },
        { title: "ZiMO Link", slug: "zimo-link" },
        { title: software[1].title, slug: software[1].slug },
      ]
    : group.services.map(({ title, slug }) => ({ title, slug }));
