# FloraDesk — Fiche rapide de soutenance

## 1. Présentation
FloraDesk est une application web de gestion de pépinière permettant de gérer les plantes, suivre le stock et consulter la météo.

## 2. Technologies
- HTML5
- CSS3
- Tailwind CSS
- JavaScript Vanilla
- JSON
- Fetch API
- Open-Meteo API

## 3. Fonctionnalités
- Dashboard avec KPI.
- Affichage des plantes.
- CRUD : Ajouter, afficher, modifier et supprimer.
- Recherche par nom et nom scientifique.
- Filtrage et tri.
- Pagination : 12 plantes par page.
- Alerte de stock critique (quantité ≤ 5).
- Consultation de la météo par ville.

## 4. Structure des fichiers
- `main.js` : initialisation et affichage.
- `api.js` : appels API.
- `dashboard.js` : calcul des KPI.
- `filter.js` : recherche et filtrage.
- `stock.js` : gestion du stock.
- `weather.js` : météo.
- `plants.json` : données des plantes.

## 5. JavaScript utilisé
- DOM
- addEventListener
- Fetch
- Async / Await
- Try / Catch
- Map
- Filter
- Reduce
- ForEach
- Event Delegation

## 6. Calculs importants
- Stock disponible : `quantity > 0`
- Stock critique : `quantity <= 5`
- Valeur du stock : `quantity * price`
- Pagination : 12 plantes par page.

## 7. Questions probables du jury
1. Pourquoi avez-vous choisi ce projet ?
2. Quelle est la différence entre Map et Filter ?
3. À quoi sert Reduce ?
4. Qu'est-ce qu'une Promise ?
5. Pourquoi utiliser Async/Await ?
6. À quoi sert Fetch ?
7. Comment fonctionne votre CRUD ?
8. Comment calculez-vous les KPI ?
9. Comment fonctionne votre recherche ?
10. Quelles difficultés avez-vous rencontrées ?

## 8. Présentation orale courte

« FloraDesk est une application web de gestion de pépinière. Elle permet de gérer les plantes, suivre les quantités disponibles, détecter les stocks critiques et consulter la météo.

J'ai utilisé HTML, CSS, Tailwind CSS et JavaScript Vanilla. Les données sont stockées dans un fichier JSON et récupérées avec Fetch API. »

