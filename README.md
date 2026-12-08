
# La Ligue — Projet I426

Ce projet est développé dans le cadre du module **I426 — Développer un logiciel avec des méthodes agiles**, formation FID2.

**La Ligue** est une plateforme web de gestion et de suivi de tournois esport. Elle permet aux organisateurs de gérer des compétitions, aux équipes de participer et aux spectateurs de suivre les résultats et de faire des pronostics.

## Technologies utilisées

- Vue 3
- Vite
- JavaScript
- Node.js (version 20 ou supérieure)
- npm

## Démarrer le projet

### Prérequis

Avant de commencer, vérifiez que Node.js (v20 ou plus récent) et npm sont installés.

Pour vérifier les versions :

```bash
node -v
npm -v
```

### Installation

Clonez le dépôt GitHub :

```bash
git clone https://github.com/N0t4b3n123/P-426-La_Ligue-1.git
```

Accédez au dossier du projet :

```bash
cd P-426-La_Ligue-1
```

Installez les dépendances :

```bash
npm install
```

### Lancer l'application

Démarrez le serveur de développement :

```bash
npm run dev
```

Ouvrez ensuite l'adresse indiquée dans le terminal, généralement :

http://localhost:5173

### Compiler le projet

Pour générer une version de production :

```bash
npm run build
```

## Lancer les tests

Pour exécuter les tests automatisés :

```bash
npm test
```

Cette commande utilise la découverte automatique intégrée à Node.js : tous les fichiers de test reconnus (notamment les fichiers `*.test.js`) sont recherchés dans le projet, y compris dans `src/tests/`. Il n'est donc pas nécessaire d'ajouter manuellement chaque nouveau fichier de test dans `package.json`.

Les tests vérifient notamment les règles métier liées aux matchs, aux pronostics, aux classements et aux statistiques des joueurs. Pour ajouter un test, créez simplement un fichier se terminant par `.test.js` dans `src/tests/`.

## Organisation du projet

Les principaux dossiers et fichiers sont organisés de la manière suivante :

- `src/App.vue` : composant principal de l'application.
- `src/components/` : composants et écrans de l'application.
- `src/data/` : données utilisées par l'application.
- `src/style.css` : styles généraux.
- `package.json` : dépendances et commandes du projet.

## Avancement des User Stories

Le développement est organisé en sprints selon la méthode agile Scrum.

### User Stories réalisées

- **US-2** : réalisée.
- **US-3** : réalisée.

### Objectif du sprint 5

Le sprint 5 a pour objectif de terminer les fonctionnalités suivantes :

- **US-10 — Statistiques d'un joueur** : permettre de consulter les statistiques d'un joueur, notamment ses matchs, ses victoires et ses points marqués.
- **US-11 — Cas particuliers des matchs** : gérer les situations particulières comme les forfaits, les ex-aequo et les matchs non joués.

L'objectif est de rendre ces deux User Stories fonctionnelles et testables à la fin du sprint.

## Description du projet

### Contexte et objectif

Le client souhaite digitaliser l'organisation de ses tournois de jeux vidéo grâce à une plateforme permettant de gérer les inscriptions, de générer automatiquement les brackets et de suivre les résultats des compétitions.

La plateforme propose également un système de pronostics gratuit pour les spectateurs, avec un classement public basé sur des points.

### Utilisateurs cibles

- **Organisateur** : crée les tournois, valide les inscriptions, saisit les résultats, gère les imprévus et consulte les statistiques.
- **Capitaine d'équipe** : inscrit son équipe à un tournoi.
- **Spectateur** : suit les tournois, consulte les classements et réalise des pronostics.

Les utilisateurs doivent se connecter pour accéder aux fonctionnalités correspondant à leur rôle.

### Fonctionnalités principales

1. **Gestion des tournois** : création et configuration des tournois.
2. **Gestion des inscriptions** : inscription des équipes et validation par l'organisateur.
3. **Bracket et compétition** : génération des brackets, saisie des scores et progression des vainqueurs.
4. **Gestion des matchs** : prise en charge des forfaits, des ex-aequo et des matchs non joués.
5. **Statistiques** : consultation des matchs, victoires et points marqués par joueur.
6. **Classements** : consultation des résultats et des classements des équipes.
7. **Pronostics** : prédictions des résultats avec attribution de points.
8. **Authentification** : connexion des utilisateurs avec des droits adaptés à leur rôle.

## Règles de développement

Le projet suit une organisation agile basée sur des User Stories et des sprints.

- Une User Story doit être présente dans le Sprint Backlog avant de commencer son développement.
- Chaque tâche doit être estimée et associée au sprint correspondant.
- Une branche Git doit être créée pour chaque User Story.
- Les modifications doivent être soumises à travers une Pull Request et relues par un autre membre de l'équipe.
- Chaque fonctionnalité doit être testée avant d'être considérée comme terminée.

### Definition of Done

Une fonctionnalité est considérée comme terminée lorsque :

- Le code est committé et poussé sur GitHub.
- La fonctionnalité fonctionne sans erreur.
- Les tests correspondant à ses critères d'acceptation sont réussis.
- Le code a été relu par un autre membre de l'équipe.
- La fonctionnalité est présentable lors de la revue de sprint.

## Règles métier importantes

- Les pronostics constituent un jeu gratuit basé sur des points.
- Aucun argent réel n'est mis en jeu.
- Les résultats des matchs doivent être cohérents avec les règles du tournoi.
- Les cas particuliers doivent être traités explicitement afin d'éviter les résultats incorrects.

## Points restant à clarifier avec le client

- Les règles exactes de départage en cas d'ex-aequo.
- Le comportement attendu lorsqu'un match n'est pas joué.
- Les règles d'attribution des victoires en cas de forfait.
- Les critères exacts de classement des équipes.
- Le processus de création de compte.

---

**Projet :** La Ligue  
**Module :** I426 — Développer un logiciel avec des méthodes agiles  
**Formation :** FID2  
**Dépôt GitHub :** https://github.com/N0t4b3n123/P-426-La_Ligue-1
