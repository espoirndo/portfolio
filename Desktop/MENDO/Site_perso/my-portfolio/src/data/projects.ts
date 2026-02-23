// src/data/projects.ts

export interface Project {
  title: string;
  tech: string;
  description: string;
  link: string;
}

export const myProjects: Project[] = [
  {
    title: "API de E-commerce Multi-tenant",
    tech: "TypeScript • NestJS • PostgreSQL",
    description: "Architecture microservices avec gestion des paiements Stripe et isolation des données.",
    link: "https://github.com/ton-pseudo/repo1"
  },
  {
    title: "Système d'Auth OAuth2",
    tech: "Node.js • Redis • Docker",
    description: "Serveur d'authentification avec rotation de tokens et protection contre les attaques par force brute.",
    link: "https://github.com/ton-pseudo/repo2"
  },
  // Tu pourras ajouter d'autres projets ici facilement !
]; 