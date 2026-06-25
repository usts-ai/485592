export const navLinks = [
  {
    label: "Fonctionnalités",
    href: "#fonctionnalites",
    children: [
      { label: "Carte interactive", href: "#carte" },
      { label: "Réseau social", href: "#social" },
      { label: "Fidélité QR", href: "#fidelite" },
    ],
  },
  { label: "Application", href: "#application" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Processus", href: "#processus" },
];

export const stats = [
  { value: 12500, suffix: "+", label: "Utilisateurs actifs" },
  { value: 890, suffix: "", label: "Entités partenaires" },
  { value: 98, suffix: "%", label: "Satisfaction client" },
  { value: 2.4, suffix: "M", label: "Messages échangés", decimals: 1 },
];

export const features = [
  {
    id: "carte",
    title: "Carte interactive",
    description:
      "Trouvez les entités proches de vous grâce à la géolocalisation en temps réel et une recherche intelligente.",
    image:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80",
    gradient: "from-[#007BFF] to-[#40E0D0]",
    tags: ["Géolocalisation", "Recherche", "Filtres"],
  },
  {
    id: "social",
    title: "Réseau social intégré",
    description:
      "Suivez vos entités préférées, échangez en messagerie instantanée et restez connecté à votre communauté.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    gradient: "from-[#7B1FA2] to-[#007BFF]",
    tags: ["Follow", "Messagerie", "Notifications"],
  },
  {
    id: "fidelite",
    title: "Programme fidélité QR",
    description:
      "Accumulez des points à chaque visite en scannant un QR code unique et débloquez des récompenses exclusives.",
    image:
      "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&q=80",
    gradient: "from-[#40E0D0] to-[#92FE9D]",
    tags: ["QR Code", "Points", "Récompenses"],
  },
];

export const chartData = [
  { mois: "Jan", utilisateurs: 4200, messages: 18000, scans: 3200 },
  { mois: "Fév", utilisateurs: 5100, messages: 24000, scans: 4100 },
  { mois: "Mar", utilisateurs: 6800, messages: 31000, scans: 5200 },
  { mois: "Avr", utilisateurs: 8200, messages: 38000, scans: 6400 },
  { mois: "Mai", utilisateurs: 9800, messages: 45000, scans: 7800 },
  { mois: "Juin", utilisateurs: 12500, messages: 52000, scans: 9100 },
];

export const pieData = [
  { name: "Restaurants", value: 32, color: "#007BFF" },
  { name: "Commerces", value: 28, color: "#7B1FA2" },
  { name: "Services", value: 22, color: "#40E0D0" },
  { name: "Événements", value: 18, color: "#92FE9D" },
];

export const recentActivity = [
  {
    user: "Marie L.",
    action: "a scanné un QR code",
    entity: "Café des Arts",
    time: "Il y a 2 min",
  },
  {
    user: "Thomas B.",
    action: "a suivi",
    entity: "Boutique Élégance",
    time: "Il y a 5 min",
  },
  {
    user: "Sophie M.",
    action: "a envoyé un message à",
    entity: "Spa Zenith",
    time: "Il y a 8 min",
  },
  {
    user: "Lucas P.",
    action: "a débloqué une récompense chez",
    entity: "Boulangerie du Coin",
    time: "Il y a 12 min",
  },
];

export const steps = [
  {
    number: "01",
    title: "Cadrage et besoins",
    description:
      "Collecte des attentes et spécifications auprès des parties prenantes pour définir le périmètre.",
  },
  {
    number: "02",
    title: "Développement",
    description:
      "Mise en œuvre des fonctionnalités principales avec les meilleures pratiques React Native et React.js.",
  },
  {
    number: "03",
    title: "Tests et déploiement",
    description:
      "Tests fonctionnels détaillés et mise en production de l'application mobile et du dashboard web.",
  },
];

export const nearbyEntities = [
  { name: "Café des Arts", distance: "0.3 km", rating: 4.8, category: "Restaurant" },
  { name: "Spa Zenith", distance: "0.7 km", rating: 4.9, category: "Bien-être" },
  { name: "Boutique Élégance", distance: "1.1 km", rating: 4.6, category: "Mode" },
];

export const socialFeed = [
  { name: "Café des Arts", message: "Nouveau menu dégustation ce week-end !", likes: 124 },
  { name: "Spa Zenith", message: "Offre -20% sur les soins du visage", likes: 89 },
];
