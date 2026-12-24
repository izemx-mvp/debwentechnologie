export const site = {
  name: "DEBWEN TECHNOLOGIE",
  shortName: "D.W.T",
  legalName: "Debwen Technologie SARL",
  description: "Distributeur de solutions d’emballage alimentaire et industriel à Casablanca.",
  address: "345, bd Chefchaouni, Aïn Sebaâ, 20600 Casablanca",
  phoneDisplay: "+212 522 34 04 00",
  phoneHref: "+212522340400",
  whatsappDisplay: "+212 661 10 42 46",
  whatsappNumber: "212661104246",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=345%2C%20bd%20Chefchaouni%2C%20A%C3%AFn%20Seba%C3%A2%2C%2020600%20Casablanca",
  registration: "RC Casablanca 172119",
  ice: "ICE 000038200000001",
} as const;

export const pageLinks = [
  { to: "/", label: "Accueil", number: "01" },
  { to: "/entreprise", label: "L’entreprise", number: "02" },
  { to: "/services", label: "Services", number: "03" },
  { to: "/produits", label: "Produits", number: "04" },
  { to: "/secteurs", label: "Secteurs", number: "05" },
  { to: "/conseils", label: "Conseils", number: "06" },
  { to: "/devis", label: "Devis et contact", number: "07" },
] as const;
