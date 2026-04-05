# Post-it App

Application de gestion de post-its développée avec Vue.js dans le cadre du module C-DEV-121 MVVM frameworks.

## Technologies utilisées

- Vue.js 3 (Composition API)
- Vite
- Vue Router
- Pinia
- ES6 Fetch API

## Fonctionnalités

- Afficher la liste des post-its
- Créer un post-it
- Voir le détail d'un post-it
- Modifier un post-it
- Supprimer un post-it
- Dates d'ajout et de modification
- Tri automatique par date de modification
- Responsive mobile

## Installation
```bash
npm install
npm run dev
```

## API

L'application utilise l'API REST disponible sur `https://postit.zoul.dev`.

| Méthode | Route | Description |
|---|---|---|
| GET | /notes | Récupérer toutes les notes |
| GET | /notes/:id | Récupérer une note |
| POST | /notes | Créer une note |
| PUT | /notes/:id | Modifier une note |
| DELETE | /notes/:id | Supprimer une note |

## Structure du projet
```
src/
├── api/
│   └── notesAPI.js
├── stores/
│   └── postit.js
├── views/
│   ├── HomeView.vue
│   └── NoteView.vue
└── router/
    └── index.ts
```