interface ServiceDetail {
  title: string;
  description: string;
  guideTitle: string;
  guide: string;
  questions: { question: string; answer: string }[];
}

export const serviceDetails: Record<string, ServiceDetail | undefined> = {
  "design-og-cad": {
    title: "Produktdesign, CAD og mekaniske beregninger",
    description: "Komplett mekanisk produktutvikling fra skisse til produksjonsklar konstruksjon.",
    guideTitle: "Fra idé til produksjonsklart produkt",
    guide:
      "Vi starter med funksjon, belastning, miljø, tilgjengelig plass og hvordan delene skal monteres. Deretter utvikler vi konseptet, dimensjonerer kritiske komponenter og avklarer materialer og toleranser. Når konstruksjonen er klar, kan vi ta den videre til den produksjonsmetoden som passer produktet best.",
    questions: [
      {
        question: "Kan ZiMO ta hele produktutviklingen?",
        answer:
          "Ja. Vi kan kombinere mekanisk design, elektronikk og software i én leveranse, avhengig av prosjektets avtalte omfang.",
      },
      {
        question: "Jeg har allerede en CAD-modell. Kan dere forbedre den?",
        answer:
          "Ja. Vi kan gå gjennom produksjonsvennlighet, toleranser, materialkostnad, montasje og funksjon og foreslå konkrete forbedringer.",
      },
      {
        question: "Får jeg produksjonsgrunnlaget?",
        answer:
          "Produksjonstegninger, modeller, beregninger og øvrig dokumentasjon avtales i prosjektet slik at du vet nøyaktig hva som leveres.",
      },
    ],
  },
  "cnc-maskinering": {
    title: "CNC-maskinering og produksjonsklare deler",
    description: "Design, toleranser, materialvalg og levering av CNC-maskinerte deler.",
    guideTitle: "Få mer verdi ut av maskineringsbudsjettet",
    guide:
      "Små endringer i konstruksjonen kan påvirke maskineringstid og pris. Vi går gjennom blant annet verktøytilgang, innvendige radier, dybder, gjenger, oppspenning og hvilke flater som faktisk krever stramme toleranser. Produksjons- og kvalitetskrav avklares før bestilling.",
    questions: [
      {
        question: "Kan jeg bestille deler fra mine egne tegninger?",
        answer:
          "Ja. Send STEP-modell og eventuelle produksjonstegninger. Vi gjennomgår filene og tilbyr levering av de avtalte delene.",
      },
      {
        question: "Hva slags materialer kan jeg velge?",
        answer:
          "Vi vurderer blant annet aluminium, rustfritt stål og tekniske plastmaterialer ut fra belastning, korrosjon, vekt, pris og hva som passer produksjonsprosessen.",
      },
      {
        question: "Må alle mål ha stramme toleranser?",
        answer:
          "Nei. Vi velger kritiske toleranser ut fra funksjon og passform, og unngår unødvendige krav som øker prisen.",
      },
    ],
  },
  sproytestoping: {
    title: "Støpeformdesign, prøvestøp og sprøytestøping",
    description: "Fra plastdel til form, prøvestøp og ferdige deler.",
    guideTitle: "Fra konstruksjon av plastdel til ferdig støpt produkt",
    guide:
      "Delens funksjon, materialvalg, veggtykkelser, slippvinkler og forventet antall styrer formkonseptet. Vi planlegger fylling, uttak og eventuelle innsatser, konstruerer støpeformen og gjennomfører prøvestøp. Ved behov justerer vi formen før videre produksjon. Tetthet, styrke og andre spesifikke krav må testes og godkjennes for den enkelte bruken.",
    questions: [
      {
        question: "Jeg har ferdig plastdeldesign. Kan dere levere støpte produkter?",
        answer:
          "Ja. Vi gjennomgår deldesignet, utformer støpeform, avklarer materiale og prosess og kan levere ferdige deler basert på kapasitet og avtalt produksjonsvolum.",
      },
      {
        question: "Kan ZiMO gjennomføre prøvestøp?",
        answer:
          "Ja. Vi har eget sprøytestøpeutstyr og kan bruke prøvestøp til å undersøke fylling, uttak, passform og andre avtalte kriterier.",
      },
      {
        question: "Hva påvirker kostnaden for en støpeform?",
        answer:
          "Blant annet geometri, materialer, antall hulrom, ønsket levetid, utstøting og hvilke egenskaper den ferdige plastdelen må oppfylle.",
      },
    ],
  },
  "3d-printing": {
    title: "Design for 3D-printing og funksjonelle FDM-deler",
    description:
      "Produksjonsoptimalisert design, funksjonelle prototyper og ferdig printede deler.",
    guideTitle: "Velg 3D-printing når det gir verdi",
    guide:
      "Vi tar hensyn til hvordan lagretning, støttebehov, veggtykkelser, form, kanaler og innfesting påvirker printbarhet og funksjon. Deretter kan vi produsere delen og teste passform eller montasje. Metoden kan også brukes til å avklare konstruksjonen før CNC-maskinering eller sprøytestøping.",
    questions: [
      {
        question: "Kan dere designe en del jeg vil ha printet?",
        answer:
          "Ja, det er særlig her vi tilfører verdi. Vi utvikler delen med funksjon, printprosess og budsjett i tankene.",
      },
      {
        question: "Kan 3D-printing brukes til funksjonelle deler?",
        answer:
          "Ja, når materiale, geometri, lagretning og belastning passer bruken. Vi vurderer dette mot prosjektkravene før produksjon.",
      },
      {
        question: "Når bør man velge sprøytestøping i stedet?",
        answer:
          "Når ønsket volum, krav til overflate og materialegenskaper tilsier det, kan en støpeform gi bedre økonomi. Vi kan sammenligne alternativene med deg.",
      },
    ],
  },
  kretskort: {
    title: "Komplett PCB-design og robust industriell elektronikk",
    description:
      "Kretskort fra krav, skjema og layout til montert kort, firmware og funksjonstest.",
    guideTitle: "Fra kravspesifikasjon til funksjonstestet elektronikk",
    guide:
      "Vi avklarer forsyning, signaler, kommunikasjon, miljø og plass først. Deretter velger vi komponenter, utarbeider skjema og PCB-layout og klargjør produksjonsgrunnlaget. Kort og firmware testes sammen, med fokus på avtalte funksjoner og robusthet. Vi kan integrere kablet industriell kommunikasjon og relevante trådløse moduler som LTE og 5G.",
    questions: [
      {
        question: "Må jeg ha et ferdig skjema eller kretskort?",
        answer: "Nei. Vi kan starte med systemkrav, signaler, mekaniske mål og ønsket funksjon.",
      },
      {
        question: "Kan ZiMO utvikle både kretskort og firmware?",
        answer:
          "Ja. Vi utvikler de to sammen der det er hensiktsmessig, slik at signaler, innganger, utganger, kommunikasjon og feilhåndtering samspiller.",
      },
      {
        question: "Kan produktet designes for et krevende miljø?",
        answer:
          "Ja. Vi avklarer relevante krav til eksempelvis temperatur, vibrasjoner, elektrisk støy og kapsling. Eventuelle sertifiserings- eller formelle kvalifikasjonskrav avklares separat.",
      },
    ],
  },
  "montering-og-test": {
    title: "Elektronikksystemer, montering, integrasjon og test",
    description:
      "Komplette robuste elektroniske produkter, sammenstilling, feilsøking og redesign.",
    guideTitle: "Lever et system, ikke bare et kretskort",
    guide:
      "Vi ser på hvordan elektronikken skal brukes og installeres: mekanisk kapsling, strømforsyning, ledninger, kontakter, festepunkter og software. Systemet sammenstilles, funksjonstestes og dokumenteres i samsvar med avtalte krav, og vi vurderer robusthet tidlig for å unngå kostbare omarbeidinger.",
    questions: [
      {
        question: "Kan ZiMO levere et ferdig produkt?",
        answer:
          "Ja. Vi kan kombinere kretskort, kapsling, kontakter, kabling og software til en komplett enhet.",
      },
      {
        question: "Kan dere erstatte elektronikk som er utgått eller vanskelig å få tak i?",
        answer:
          "Ja. Vi gjennomgår funksjonen, de eksisterende grensesnittene og eventuelle mekaniske begrensninger, og vurderer redesign eller en ny løsning.",
      },
      {
        question: "Hvordan dokumenteres test og kvalitet?",
        answer:
          "Vi avtaler testkriterier og dokumentasjon for prosjektet. Funksjonstest er ikke det samme som en formell sertifisering, som må avklares dersom den kreves.",
      },
    ],
  },
  "programvare-og-hmi": {
    title: "Lokal styringssoftware, HMI og industriell kommunikasjon",
    description:
      "Tilpassede Windows- og Linux-applikasjoner, berøringsvennlige operatørskjermer og utstyrsintegrasjon.",
    guideTitle: "Software som fungerer ved utstyret",
    guide:
      "Vi starter med hva operatøren faktisk trenger å se og gjøre, hvilke signaler og protokoller utstyret støtter og hvordan applikasjonen skal kjøre lokalt. Status, alarmer og viktige handlinger får faste plasser. Vi tilpasser kommunikasjon og datainnsamling til utstyret, og kan integrere mot ZiMO Link når fjernoppfølging er ønsket.",
    questions: [
      {
        question: "Hvilke kommunikasjonsprotokoller kan ZiMO bruke?",
        answer:
          "Vi jobber blant annet med Modbus TCP og RTU, CAN, Ethernet, RS-485 og RS-232. Hvilke grensesnitt som faktisk skal brukes avklares mot utstyret.",
      },
      {
        question: "Kan vi modernisere en eksisterende operatørskjerm uten å erstatte alt?",
        answer:
          "Ofte ja. Vi vurderer tilgjengelig styring, operatørskjerm, signaler og godkjente grensesnitt før vi avklarer omfanget.",
      },
      {
        question: "Kan løsningen oppgraderes senere?",
        answer:
          "Ja. Vi kan tilby vedlikehold, versjonering, oppdateringer og videreutvikling etter avtale, samt integrasjon mot ZiMO Link der det passer.",
      },
    ],
  },
  firmware: {
    title: "Industriell firmware til STM32 og andre mikrokontrollere",
    description:
      "Innebygd software for industriell I/O, sensorer, datainnsamling, signalbehandling og kommunikasjon.",
    guideTitle: "Maskinvare og firmware utviklet som én løsning",
    guide:
      "Når vi selv utvikler kretskortet, kan vi planlegge firmware, pinnefordeling, signalgrensesnitt og testpunkter sammen med maskinvaren. Vi bygger opp funksjonene på faktisk elektronikk og tester systemets avtalte I/O, kommunikasjon og signalbehandling. STM32 brukes ofte, med andre mikrokontrollere der prosjektet tilsier det.",
    questions: [
      {
        question: "Kan ZiMO lage firmware på et eksisterende kort?",
        answer:
          "Vi kan vurdere det dersom skjema, maskinvareinformasjon og programmeringsmulighet er tilgjengelig. Hovedfokuset vårt er firmware som del av egen kretskortutvikling.",
      },
      {
        question: "Hvilke oppgaver kan firmware håndtere?",
        answer:
          "Blant annet industrielle digitale og analoge I/O, sensorer, datainnsamling, signalbehandling, lokal styringslogikk og kommunikasjon.",
      },
      {
        question: "Kan dere også lage kretskortet og operatørskjermen?",
        answer:
          "Ja. Vi kan levere elektronikk og firmware sammen, og utvikle lokal styringssoftware og HMI som kommuniserer med kortet.",
      },
    ],
  },
};
