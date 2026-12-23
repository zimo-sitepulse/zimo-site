export const siteUrl = "https://www.zimo.no";
export const companySummary =
  "ZiMO utvikler fysiske produkter i Stavanger. Vi kombinerer mekanisk design og produksjon, elektronikk og software.";
export const companyDescription =
  companySummary + " Vi utvikler også ZiMO Link for industriell overvåking og fjernstyring.";
export const companyLinkedIn = "https://www.linkedin.com/company/zimoas/";

export const organization = {
  "@type": "Organization",
  "@id": siteUrl + "/#zimo",
  name: "ZiMO",
  legalName: "ZiMO AS",
  url: siteUrl + "/",
  logo: siteUrl + "/brand/ZiMO_full_black.svg",
  description: companyDescription,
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
