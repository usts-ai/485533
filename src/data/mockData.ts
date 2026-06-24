export const moods = [
  { id: 'joyeux', label: 'Joyeux', color: '#FFD700', angle: 0 },
  { id: 'serein', label: 'Serein', color: '#98FF98', angle: 51.4 },
  { id: 'anxieux', label: 'Anxieux', color: '#ADD8E6', angle: 102.8 },
  { id: 'triste', label: 'Triste', color: '#AEC6CF', angle: 154.2 },
  { id: 'energique', label: 'Énergique', color: '#FF6F61', angle: 205.6 },
  { id: 'fatigue', label: 'Fatigué', color: '#E6E6FA', angle: 257 },
  { id: 'grateful', label: 'Reconnaissant', color: '#FFB6C1', angle: 308.4 },
];

export const features = [
  {
    id: 'roue',
    title: 'Roue d\'humeur',
    description: 'Visualisez votre état mental en un geste et recevez des recommandations personnalisées par intelligence artificielle.',
    gradient: 'from-[#98FF98] to-[#ADD8E6]',
  },
  {
    id: 'journal',
    title: 'Journal quotidien',
    description: 'Exprimez vos pensées dans un espace bienveillant, protégé et conçu pour vous accompagner chaque jour.',
    gradient: 'from-[#ADD8E6] to-[#E6E6FA]',
  },
  {
    id: 'dashboard',
    title: 'Tableau de bord',
    description: 'Suivez votre évolution émotionnelle avec des graphiques clairs et des indicateurs motivants.',
    gradient: 'from-[#E6E6FA] to-[#98FF98]',
  },
  {
    id: 'communaute',
    title: 'Communauté bienveillante',
    description: 'Partagez, échangez et trouvez du soutien auprès d\'une communauté qui vous comprend vraiment.',
    gradient: 'from-[#98FF98] to-[#E6E6FA]',
  },
];

export const communityPosts = [
  {
    id: 1,
    author: 'Léa M.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    mood: 'Serein',
    content: 'Aujourd\'hui j\'ai pris 10 minutes pour respirer. Petit pas, grande victoire.',
    likes: 142,
    time: 'Il y a 2h',
  },
  {
    id: 2,
    author: 'Thomas R.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    mood: 'Reconnaissant',
    content: 'Merci à cette communauté pour les mots doux hier soir. Vous m\'avez aidé à traverser une nuit difficile.',
    likes: 287,
    time: 'Il y a 5h',
  },
  {
    id: 3,
    author: 'Amine K.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    mood: 'Joyeux',
    content: 'Première semaine complète avec mon journal FCV. Je me sens plus aligné avec moi-même.',
    likes: 98,
    time: 'Il y a 8h',
  },
];

export const stats = [
  { value: 12500, suffix: '+', label: 'Utilisateurs actifs' },
  { value: 98, suffix: '%', label: 'Satisfaction' },
  { value: 45000, suffix: '+', label: 'Entrées de journal' },
  { value: 4.9, suffix: '/5', label: 'Note App Store' },
];

export const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#roue', label: 'Roue d\'humeur' },
  { href: '#communaute', label: 'Communauté' },
  { href: '#telecharger', label: 'Télécharger' },
];

export const footerLinks = {
  produit: [
    { label: 'Fonctionnalités', href: '#fonctionnalites' },
    { label: 'Roue d\'humeur', href: '#roue' },
    { label: 'Journal', href: '#fonctionnalites' },
    { label: 'Communauté', href: '#communaute' },
  ],
  entreprise: [
    { label: 'À propos', href: '#accueil' },
    { label: 'Blog', href: '#accueil' },
    { label: 'Carrières', href: '#accueil' },
    { label: 'Presse', href: '#accueil' },
  ],
  legal: [
    { label: 'Mentions légales', href: '#accueil' },
    { label: 'Politique de confidentialité', href: '#accueil' },
    { label: 'CGU', href: '#accueil' },
    { label: 'Cookies', href: '#accueil' },
  ],
};

export const heroImage = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=800&fit=crop';
export const showcaseImage = 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop';
export const communityImage = 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=800&fit=crop';
