# Dev Portfolio – Douaa Mahdhi

Mon portfolio personnel : un site bilingue (français par défaut, anglais en un clic) qui présente mon profil, mes compétences, mes projets et ma recherche de stage en développement Full-Stack.

**Site en ligne :** https://douaa-mh.github.io/dev-portfolio/ _(à activer, voir plus bas)_

## Technologies

- HTML5
- CSS3 (variables, grid, flexbox, responsive)
- JavaScript (menu mobile, changement de langue FR / EN)
- Git et GitHub

## Structure du projet

```
dev-portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── images/douaa.jpg        ← ta photo (optionnelle)
└── cv/Douaa-Mahdhi-CV.pdf
```

## Lancer le projet en local

1. Télécharger ou cloner le dépôt :
   ```bash
   git clone https://github.com/Douaa-mh/dev-portfolio.git
   ```
2. Ouvrir `index.html` dans un navigateur (ou utiliser l'extension _Live Server_ de VS Code).

## Ajouter ta photo

Place une image carrée nommée `douaa.jpg` dans le dossier `images/`. Elle remplace automatiquement les initiales « DM ».

## Changer les couleurs

Toutes les couleurs sont dans le bloc `:root` au début de `css/style.css` (`--primary`, `--bg`, `--bg-alt`, etc.).

## Publier le site avec GitHub Pages

1. Envoie le projet sur GitHub (`git add .`, `git commit -m "Nouveau portfolio"`, `git push`).
2. Sur GitHub : **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
3. Après une minute, le site est disponible à l'adresse indiquée.

## Aperçu

Ajoute ici une capture d'écran du site :

```
![Aperçu du portfolio](images/apercu.png)
```

## Contact

- Email : dou3a7998@gmail.com
- LinkedIn : https://www.linkedin.com/in/douaa-douaa-855a1a451
- GitHub : https://github.com/Douaa-mh
