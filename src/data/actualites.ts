// Actualités de la page d'accueil.
// Pour ajouter un film : copier un bloc, changer les infos. Les entrées sont facultatives (laisser vide si inconnues).

export type Personne = { nom: string; slug?: string };

export type FilmActu = {
  titre: string;
  affiche: string;
  realisateur: string;
  premierAssistant?: string;
  sortie: string; // ce qui s'affiche : « 18 novembre 2026 », « Canal+ · dès le 2 novembre 2026 »…
  entrees?: string; // ex. « 1,2 M d'entrées »
  note?: string; // mise en avant en orange (ressortie, prix…)
  responsables: Personne[];
  coachs?: Personne[];
};

const LIV: Personne = { nom: "Liv Charpentier", slug: "liv-charpentier" };
const ELEONORE: Personne = { nom: "Éléonore Aguillon", slug: "eleonore-aguillon" };
const CHRISTOPHE: Personne = { nom: "Christophe Denis", slug: "christophe-denis" };

// Bandeau : films et séries sortis récemment (du plus récent au plus ancien)
export const filmsRecents: FilmActu[] = [
  { titre: "Camembert", affiche: "/affiches/camembert.jpg", realisateur: "Matthieu Rumani et Nicolas Slomka", premierAssistant: "Lucie Wagner", sortie: "Au cinéma le 18 novembre 2026", responsables: [ELEONORE] },
  { titre: "Singapura", affiche: "/affiches/cdenis/singapura.jpg", realisateur: "Danielle Arbid et Lucie Borleteau", sortie: "Canal+ · dès le 2 novembre 2026", responsables: [CHRISTOPHE] },
  { titre: "Les Disparus des Argonnes", affiche: "/affiches/liv/les-disparus-des-argonnes.jpg", realisateur: "Safy Nebbou", premierAssistant: "Marie Doller", sortie: "france.tv · France 2 en novembre 2026", responsables: [LIV] },
  { titre: "Quelques mots d'amour", affiche: "/affiches/quelques-mots-d-amour.jpg", realisateur: "Rudi Rosenberg", sortie: "Au cinéma le 28 octobre 2026", responsables: [ELEONORE] },
  { titre: "Sanguine", affiche: "/affiches/sanguine.jpg", realisateur: "Marion Le Corroller", premierAssistant: "Élodie Morales", sortie: "Au cinéma le 28 octobre 2026", responsables: [ELEONORE] },
  { titre: "Karma", affiche: "/affiches/liv/karma.jpg", realisateur: "Guillaume Canet", premierAssistant: "Juliette Crété", sortie: "Au cinéma le 21 octobre 2026", responsables: [LIV, CHRISTOPHE], coachs: [{ nom: "Amour Rawyler" }] },
  { titre: "Le Triangle d'or", affiche: "/affiches/le-triangle-d-or.jpg", realisateur: "Hélène Rosselet-Ruiz", sortie: "Au cinéma le 29 juillet 2026", responsables: [ELEONORE] },
  { titre: "Histoires parallèles", affiche: "/affiches/liv/histoire-parallele.jpg", realisateur: "Asghar Farhadi", premierAssistant: "Joseph Rapp", sortie: "Au cinéma le 14 mai 2026", responsables: [LIV], coachs: [{ nom: "Delphine Labey" }] },
  { titre: "L'Abandon", affiche: "/affiches/liv/abandon.jpg", realisateur: "Vincent Garenq", premierAssistant: "Thierry Verrier", sortie: "Au cinéma le 13 mai 2026", note: "Ressorti en salles le 23 septembre 2026, avec un programme pour les scolaires", responsables: [LIV] },
  { titre: "La Guerre des prix", affiche: "/affiches/la-guerre-des-prix.jpg", realisateur: "Anthony Dechaux", sortie: "Au cinéma le 18 mars 2026", responsables: [ELEONORE] },
  { titre: "Chasse gardée 2", affiche: "/affiches/chasse-gardee-2.jpg", realisateur: "Antonin Fourlon et Frédéric Forestier", sortie: "Au cinéma le 10 décembre 2025", responsables: [ELEONORE] },
];

export type Breve = { titre: string; detail: string; date: string; lien?: string; photo?: string };

export const enTournage: { titre: string; realisateur: string; premierAssistant?: string; production?: string; periode: string; responsables: Personne[]; coachs?: Personne[] }[] = [
  // Tournages en cours
  { titre: "RUSH", realisateur: "Laure De Butler", production: "HBO et Studio 14 Films – First Love", periode: "Série · tournage jusqu'au 15 décembre 2026 · Paris, Île-de-France", responsables: [LIV] },
];

export const auCinema = ["Camembert", "Quelques mots d'amour", "Sanguine", "Karma"];
export const aLaTele = ["Singapura", "Les Disparus des Argonnes"];

export const vieArenca: Breve[] = [
  { titre: "Le règlement intérieur a été mis à jour", detail: "Nouvelles cotisations et Bureau de quatre postes.", date: "29 novembre 2026", lien: "/metier?onglet=reglement" },
  { titre: "Bienvenue à Marine Longuet", detail: "Responsable enfants, assistante réalisation et casting, elle rejoint l'association.", date: "Novembre 2026", lien: "/member/marine-longuet", photo: "/marine-longuet.jpg" },
  { titre: "La charte a été mise à jour", detail: "Nouveau préambule : ce que l'ARENCA souhaite promouvoir sur les tournages.", date: "19 novembre 2026", lien: "/metier?onglet=charte" },
  { titre: "Nouveau partenaire", detail: "Les précepteur·rices de l'École au cinéma rejoignent nos partenaires.", date: "Novembre 2026", lien: "/members" },
];
