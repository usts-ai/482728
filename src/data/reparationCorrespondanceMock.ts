export type ModuleCatalogItem = {
  id: string;
  nom: string;
  symptomes: string;
  prixDiag: string;
  delai: string;
  image: string;
};

export const MODULES_CATALOGUE: ModuleCatalogItem[] = [
  {
    id: "bcm",
    nom: "Boîtier BCM / confort",
    symptomes: "Vitres bloquées, centralisation capricieuse, veille anormale",
    prixDiag: "89 €",
    delai: "48 h ouvrées",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "abs",
    nom: "Calculateur ABS / ESP",
    symptomes: "Voyant allumé, freinage irrégulier, défaut capteur",
    prixDiag: "109 €",
    delai: "72 h ouvrées",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "boite",
    nom: "TCU / gestion boîte auto",
    symptomes: "Patinage, passage de rapport brutal, mode dégradé",
    prixDiag: "129 €",
    delai: "5 j ouvrés",
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=900&q=80",
  },
];

export const KPI_MOCK = [
  { label: "Réparations livrées", valeur: 1842, suffixe: "", couleur: "#C62828" },
  { label: "Taux de réussite", valeur: 97, suffixe: "%", couleur: "#0D47A1" },
  { label: "Délai moyen retour", valeur: 6, suffixe: " j", couleur: "#B0B0B0" },
];

export const GRAPHIQUE_MOCK = [
  { mois: "Jan", reparations: 42 },
  { mois: "Fév", reparations: 58 },
  { mois: "Mar", reparations: 51 },
  { mois: "Avr", reparations: 73 },
  { mois: "Mai", reparations: 69 },
  { mois: "Juin", reparations: 88 },
];
