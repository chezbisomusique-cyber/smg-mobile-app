import type { IconName } from "@/components/mobile-ui";

export const SITE = "https://storymakersgroup.cg";
export const CONTACT = {
  phoneLabel: "+242 06 514 70 90",
  phoneLink: "tel:+242065147090",
  email: "storymakersgroupom@gmail.com",
  emailLink: "mailto:storymakersgroupom@gmail.com",
  whatsapp: "https://wa.me/242065147090?text=Bonjour%20STORY%20MAKERS%20GROUP%2C%20je%20souhaite%20avoir%20des%20informations.",
  maps: "https://www.google.com/maps/search/?api=1&query=Pointe-Noire%2C+Congo",
};

export type Service = { title: string; description: string; icon: IconName; path: string; accent: string };
export const SERVICES: Service[] = [
  { title: "Agence audiovisuelle", description: "Films, clips, design et communication", icon: "videocam-outline", path: "agence.html", accent: "#E6EFFF" },
  { title: "Story Makers TV", description: "Programmes, directs et replays", icon: "tv-outline", path: "tv.html", accent: "#EEF1FF" },
  { title: "Formations", description: "Des compétences pratiques, en ligne et en salle", icon: "school-outline", path: "formations.html", accent: "#FFF4D6" },
  { title: "Marketplace", description: "Produits numériques et services", icon: "bag-handle-outline", path: "marketplace.html", accent: "#E7F8EE" },
  { title: "Restaurants", description: "Découvrez les tables et commandes locales", icon: "restaurant-outline", path: "restaurants.html", accent: "#FFF1F2" },
  { title: "Boutiques", description: "Commerces et produits de proximité", icon: "storefront-outline", path: "boutiques.html", accent: "#EAF1F7" },
  { title: "Espace Santé Globale", description: "Pharmacies, cliniques et laboratoires", icon: "medkit-outline", path: "sante.html", accent: "#E7F8EE" },
  { title: "Immobilier", description: "Maisons, terrains et bureaux", icon: "home-outline", path: "immobilier.html", accent: "#F1EEFF" },
  { title: "Sport", description: "Clubs, tournois et retransmissions", icon: "football-outline", path: "sport.html", accent: "#EAF1F7" },
  { title: "Location de matériels", description: "Caméras, sonorisation et événementiel", icon: "camera-outline", path: "location.html", accent: "#E6EFFF" },
  { title: "Espace Emploi", description: "Offres, stages et missions", icon: "briefcase-outline", path: "emploi.html", accent: "#FFF4D6" },
  { title: "Communauté internationale", description: "Réseau de créateurs et d’entrepreneurs", icon: "people-outline", path: "communaute.html", accent: "#EEF1FF" },
  { title: "Chez Biso Stream", description: "Musique, artistes et streaming", icon: "musical-notes-outline", path: "musique.html", accent: "#FFF1F2" },
  { title: "Boulangerie & Pâtisserie", description: "Produits frais et commerces partenaires", icon: "cafe-outline", path: "boulangerie.html", accent: "#FFF4D6" },
  { title: "Atelier des Talents", description: "Formations et créations de talents", icon: "sparkles-outline", path: "talents.html", accent: "#F1EEFF" },
  { title: "Flash Event", description: "Événements, animations et couverture", icon: "calendar-outline", path: "flash-event.html", accent: "#FFF1F2" },
  { title: "Espace Religion", description: "Communautés, horaires et événements", icon: "heart-outline", path: "religion.html", accent: "#E7F8EE" },
  { title: "Brasserie & Gros", description: "Commandes en gros et devis", icon: "beer-outline", path: "gros.html", accent: "#FFF4D6" },
  { title: "Multimédia & imprimerie", description: "Impression et services multimédia", icon: "print-outline", path: "imprimerie.html", accent: "#EAF1F7" },
  { title: "Espace vendeur", description: "Ouvrez et gérez votre boutique", icon: "pricetag-outline", path: "vendeur.html", accent: "#E7F8EE" },
  { title: "Assistante virtuelle", description: "Questions et orientation rapide", icon: "chatbubbles-outline", path: "assistante.html", accent: "#EEF1FF" },
  { title: "Contact & réservation", description: "Parlez de votre projet à l’équipe", icon: "calendar-number-outline", path: "contact.html", accent: "#E6EFFF" },
];

export const COURSES = [
  { title: "Devenir expert Photoshop en 2 semaines", category: "Infographie", price: "10 500 FCFA", detail: "Vidéos, rendez-vous live et exercices pratiques", featured: true },
  { title: "Montage vidéo · Premiere Pro & CapCut", category: "Vidéo", price: "25 000 FCFA", detail: "Montage, rythme, son et sous-titres", featured: false },
  { title: "Intelligence artificielle : outils & productivité", category: "Intelligence artificielle", price: "25 000 FCFA", detail: "Des outils IA pour le travail et les contenus", featured: false },
];

export const PRODUCTS = [
  { title: "Templates Photoshop — Affiches & flyers", category: "Design", price: "3 000 FCFA", detail: "20 fichiers PSD personnalisables" },
  { title: "Pack réseaux sociaux · 60 visuels", category: "Design", price: "5 000 FCFA", detail: "Posts, stories et couvertures prêts à adapter" },
  { title: "Presets & LUTs vidéo cinéma", category: "Vidéo", price: "4 000 FCFA", detail: "Pour Premiere, DaVinci et CapCut" },
];

export function siteLink(path: string) {
  return `${SITE}/${path.replace(/^\//, "")}`;
}
