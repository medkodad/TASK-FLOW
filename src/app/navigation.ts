export interface NavigationItem {
  path: string;
  label: string;
  icon: string;
  description: string;
  group: 'Espace' | 'Explorer';
}

export const navigation: NavigationItem[] = [
  { path: '/', label: 'Accueil', icon: 'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z', description: 'Vue générale de votre espace.', group: 'Espace' },
  { path: '/task', label: 'Tâches', icon: 'M9 6h12M9 12h12M9 18h12M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17', description: 'Organisez et gérez vos tâches au quotidien.', group: 'Espace' },
  { path: '/articles', label: 'Articles', icon: 'M6 3h9l5 5v13H6zM14 3v6h6M9 13h8M9 17h8', description: 'Suivez vos articles et leurs priorités.', group: 'Espace' },
  { path: '/person-list', label: 'Personnes', icon: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 4a4 4 0 0 1 0 8M20 21v-2a4 4 0 0 0-3-4', description: 'Consultez et enrichissez votre liste de personnes.', group: 'Espace' },
  { path: '/courses', label: 'Cours', icon: 'M3 5h7a3 3 0 0 1 3 3v13a4 4 0 0 0-4-3H3zM13 8a3 3 0 0 1 3-3h5v13h-5a4 4 0 0 0-3 3', description: 'Explorez les exemples et concepts Angular.', group: 'Explorer' },
  { path: '/catalogue', label: 'Catalogue', icon: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4', description: 'Parcourez les produits et filtrez le catalogue.', group: 'Explorer' },
  { path: '/panier', label: 'Panier', icon: 'M3 4h2l3 12h11l2-9H6M9 20h.1M18 20h.1', description: 'Retrouvez vos produits et le total du panier.', group: 'Explorer' },
  { path: '/formulaire', label: 'Formulaire', icon: 'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5', description: 'Testez la saisie réactive et son aperçu.', group: 'Explorer' },
  { path: '/pays', label: 'Pays du monde', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18', description: 'Découvrez les capitales et populations du monde.', group: 'Explorer' },
  { path: '/about', label: 'À propos', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v6M12 7h.01', description: 'Découvrez les technologies de TaskFlow.', group: 'Explorer' }
];
