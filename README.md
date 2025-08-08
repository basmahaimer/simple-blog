# 📚 SimpleBlog

**SimpleBlog** est une petite application de blog réalisée avec **React**, permettant de :
- Consulter une liste d’articles depuis l’API [DummyJSON](https://dummyjson.com/docs/posts)
- Voir le détail d’un article
- Publier un nouvel article via un formulaire
- Afficher un message d’erreur si le formulaire est soumis vide

---

## 🚀 Fonctionnalités

- 📰 **Liste des articles** : affichés depuis l’API [DummyJSON](https://dummyjson.com/posts) + articles ajoutés localement
- 🔍 **Voir plus** : bouton pour accéder à la page de détails
- ✏️ **Ajout d’un article** : formulaire avec validation
- ⚠️ **Message d’erreur** : si champs vides
- 🎨 **Design responsive** : fond beige clair, titres vert armée, grille type Pinterest
- 📌 **Navbar sticky** pour une navigation rapide

---

## 🛠️ Technologies utilisées

- **React** (create-react-app)
- **React Router DOM** (navigation)
- **Fetch API** pour les requêtes HTTP
- **CSS pur** pour le style (responsive)
- **JavaScript ES6+**

---

## 📂 Structure du projet

src/
│
├── components/
│ ├── ArticleList.js # Liste des articles
│ ├── ArticleDetails.js # Détail d’un article
│ ├── NvArticleForm.js # Formulaire d’ajout
│ ├── HelloUser.js # Composant en classe (message de bienvenue)
│
├── data/
│ └── Api.js # (Optionnel, ancienne simulation API)
│
├── App.js # Composant principal
├── App.css # Style global
├── index.js # Point d'entrée React
└── index.css # Style global complémentaire

---

## 📦 Installation et exécution

1. **Cloner le dépôt** ou extraire le zip :
```bash
git clone <lien-du-repo>
cd simple-blog

2. **Installer les dépendances** : 
```bash
npm install

3. **Lancer le projet **:
```bash
npm start
L’application s’ouvrira sur http://localhost:3000.

👩‍💻 Auteur

Développeuse Front-End : [HAIMER BASMA]


