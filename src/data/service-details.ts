interface ServiceDetail {
  title: string;
  description: string;
  guideTitle: string;
  guide: string;
  questions: { question: string; answer: string }[];
}

export const serviceDetails: Record<string, ServiceDetail | undefined> = {
  kretskort: {
    title: "PCB-design og kretskortutvikling i Stavanger",
    description:
      "ZiMO utvikler kretskort fra krav og skjema til PCB-layout, produksjonsfiler og første kort som kan funksjonstestes.",
    guideTitle: "Når er det verdt å lage et eget kretskort?",
    guide:
      "Et eget kort gir mening når standardmoduler tar for stor plass, krever for mye kabling eller ikke passer med kontaktene og signalene i produktet. Vi avklarer mål, forsyning og grensesnitt først, og skiller mellom det første kortet du kan teste og et kort som er klart for serie.",
    questions: [
      {
        question: "Må jeg ha et ferdig skjema?",
        answer:
          "Nei. En beskrivelse av funksjonen, hvilke signaler som skal inn og ut, og hvor mye plass kortet har, er nok til å begynne å avklare omfanget.",
      },
      {
        question: "Kan ZiMO også få kortet produsert?",
        answer:
          "Ja. Vi kan klargjøre produksjonsfiler og komponentliste, koordinere kortproduksjon og montering, og avtale hva som skal funksjonstestes.",
      },
    ],
  },
  "programvare-og-hmi": {
    title: "HMI og operatørpanel for industrielt utstyr",
    description:
      "ZiMO utvikler lokal styringssoftware og operatørskjermer for fysisk utstyr. Små berøringspaneler utformes uten at operatøren må scrolle.",
    guideTitle: "En skjerm som fungerer ved utstyret",
    guide:
      "Vi starter med hva operatøren må se og gjøre, ikke med antall funksjoner. På et lite berøringspanel får status, alarmer og de viktigste handlingene faste plasser. Sekundære detaljer legges på egne visninger i stedet for i lange lister som må scrolles.",
    questions: [
      {
        question: "Kan vi beholde utstyret vi allerede har?",
        answer:
          "Ofte er det mulig å gjenbruke maskinvaren. Før vi lover en integrasjon, går vi gjennom skjerm, styring, tilgjengelige signaler og godkjente grensesnitt.",
      },
      {
        question: "Hva trenger ZiMO for å anslå omfanget?",
        answer:
          "Send gjerne et bilde av dagens skjerm, målene på panelet og de tre oppgavene operatøren gjør oftest. Legg ved signalliste eller grensesnittbeskrivelse hvis den finnes.",
      },
    ],
  },
  sproytestoping: {
    title: "Utvikling av støpeform og prøvestøp",
    description:
      "ZiMO hjelper med plastdel, formdesign og prøvestøp før du investerer i produksjonsverktøy eller bestiller en serie.",
    guideTitle: "Test det kritiske før du bestiller en serie",
    guide:
      "Vi avklarer delens funksjon, kritiske mål og forventet antall før vi velger formkonsept. Det første prøvestøpet kan vise om delen fylles, kan tas ut og passer sammen med resten av produktet. Egenskaper som tetthet eller styrke må testes separat når de er del av kravet.",
    questions: [
      {
        question: "Bør jeg 3D-printe delen eller lage støpeform først?",
        answer:
          "Bruk gjerne en printet del til å kontrollere geometri og passform. Prøvestøp gir mer verdi når du må undersøke hvordan valgt plast og selve støpeprosessen påvirker delen.",
      },
      {
        question: "Hva påvirker prisen på støpeformen?",
        answer:
          "Blant annet delgeometri, formmateriale, forventet antall og hvor enkelt delen kan tas ut. En STEP-fil og en kort liste over kritiske mål gjør det enklere å sammenligne alternativer.",
      },
    ],
  },
};
