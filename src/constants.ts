export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  image: string;
}

export interface Stat {
  label: string;
  value: string;
}

export const SERVICES: Service[] = [
  {
    id: "production",
    title: "Production audiovisuelle",
    description: "Creation de contenus visuels professionnels et impactants.",
    icon: "Video",
    items: ["Clips musicaux", "Videos publicitaires", "Films corporate", "Contenus reseaux sociaux"],
  },
  {
    id: "events",
    title: "Couverture d'evenements",
    description: "Immortalisez vos moments les plus precieux.",
    icon: "Camera",
    items: ["Mariages", "Conferences", "Shows & concerts", "Evenements prives"],
  },
  {
    id: "casting",
    title: "Agence d'acteurs",
    description: "Le talent au service de votre image.",
    icon: "Users",
    items: ["Mise a disposition de figurants", "Casting pour videos et films", "Direction artistique"],
  },
  {
    id: "rental",
    title: "Vente / location de materiel",
    description: "Equipez-vous avec le meilleur du marche.",
    icon: "Smartphone",
    items: ["Cameras", "Equipements lumiere", "Accessoires video"],
  },
];

export const EQUIPMENT: EquipmentItem[] = [
  { id: "1", name: "Red Komodo 6K", category: "Camera", image: "/images/materiel-en-vente-1.jpg" },
  { id: "2", name: "DJI Ronin RS3 Pro", category: "Accessoire", image: "/images/materiel-en-vente-2.jpg" },
  { id: "3", name: "Aputure 600d Pro", category: "Lumiere", image: "/images/materiel-en-vente-3.jpg" },
  { id: "4", name: "Sennheiser MKH 416", category: "Audio", image: "/images/materiel-en-vente-4.jpg" },
];

export const STATS: Stat[] = [
  { label: "Followers", value: "+12 000" },
  { label: "Projets d'impact", value: "+500" },
  { label: "Equipe professionnelle", value: "Expertise" },
  { label: "Impact visuel", value: "100%" },
];
