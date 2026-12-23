export const siteUrl = "https://www.zimo.no";
export const companySummary =
  "ZiMO utvikler fysiske produkter og industrielt utstyr i Stavanger. Vi kombinerer produktdesign og produksjon, robust elektronikk, firmware og styringssoftware.";
export const companyDescription =
  "ZiMO utvikler industrielle produkter i Stavanger: produktdesign, CNC og sprøytestøping, robuste kretskort, firmware, HMI og ZiMO Link.";
export const companyLinkedIn = "https://www.linkedin.com/company/zimoas/";

export const organization = {
  "@type": "Organization",
  "@id": siteUrl + "/#zimo",
  name: "ZiMO",
  legalName: "ZiMO AS",
  url: siteUrl + "/",
  logo: siteUrl + "/brand/ZiMO_full_black.svg",
  description: companyDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Stavanger",
    addressRegion: "Rogaland",
    addressCountry: "NO",
  },
  areaServed: { "@type": "Country", name: "Norge" },
  email: "mads.falk@zimo.no",
  identifier: { "@type": "PropertyValue", propertyID: "Organisasjonsnummer", value: "933857379" },
  sameAs: [companyLinkedIn],
  contactPoint: {
    "@type": "ContactPoint",
    email: "mads.falk@zimo.no",
    url: siteUrl + "/kontakt/",
    contactType: "sales",
    availableLanguage: "nb",
  },
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl + "/",
      name: "ZiMO",
      alternateName: "ZiMO AS",
      inLanguage: "nb",
      publisher: { "@id": organization["@id"] },
    },
  ],
};
