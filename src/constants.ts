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
    description: "Création de contenus visuels professionnels et impactants.",
    icon: "Video",
    items: ["Clips musicaux", "Vidéos publicitaires", "Films corporate", "Contenus réseaux sociaux"],
  },
  {
    id: "events",
    title: "Couverture d'événements",
    description: "Immortalisez vos moments les plus précieux.",
    icon: "Camera",
    items: ["Mariages", "Conférences", "Shows & concerts", "Événements privés"],
  },
  {
    id: "casting",
    title: "Agence d'acteurs",
    description: "Le talent au service de votre image.",
    icon: "Users",
    items: ["Mise à disposition de figurants", "Casting pour vidéos et films", "Direction artistique"],
  },
  {
    id: "rental",
    title: "Vente / location de matériel",
    description: "Équipez-vous avec le meilleur du marché.",
    icon: "Smartphone",
    items: ["Caméras", "Équipements lumière", "Accessoires vidéo"],
  },
];

export const EQUIPMENT: EquipmentItem[] = [
  { id: "1", name: "Red Komodo 6K", category: "Caméra", image: "/images/materiel-en-vente-1.jpg" },
  { id: "2", name: "DJI Ronin RS3 Pro", category: "Accessoire", image: "/images/materiel-en-vente-2.jpg" },
  { id: "3", name: "Aputure 600d Pro", category: "Lumière", image: "/images/materiel-en-vente-3.jpg" },
  { id: "4", name: "Sennheiser MKH 416", category: "Audio", image: "/images/materiel-en-vente-4.jpg" },
];

export const STATS: Stat[] = [
  { label: "Followers", value: "+12 000" },
  { label: "Projets d'impact", value: "+500" },
  { label: "Équipe professionnelle", value: "Expertise" },
  { label: "Impact visuel", value: "100%" },
];
