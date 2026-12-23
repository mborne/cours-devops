# Construction de la présentation

Les présentations (`src/slides/index.md` pour le sommaire, `src/slides/<partie>/index.md` pour chaque partie) sont rendues avec [Marp](https://marp.app/) et le thème `geodata-paris` (charte Géodata Paris) de [mborne/marp-themes](https://github.com/mborne/marp-themes) (voir ses [classes de mise en page](https://github.com/mborne/marp-themes/blob/v0.2.0/themes/geodata-paris/README.md#mises-en-page)).

* `node_modules/@mborne/marp-themes/dist/geodata-paris.css` : thème installé par `npm install` (dépendance figée sur un tag dans `package.json`)
* `theme/cours.css` : extension du thème pour les besoins du cours (images centrées avec légende, notes `>` en texte réduit, classe `dense`)
* `marp.config.js` : configuration Marp (réécriture des liens `../vm/index.md` en `../vm/` pour obtenir des URL de la forme `/cours-devops/vm/`)
* `src/slides/img` et `src/slides/schema` : illustrations partagées, référencées depuis les parties avec `../img/...`
* `build.js` : génère aussi les pages de redirection des anciennes URL (`vm.html#12` vers `vm/#12`)

## Génération de la présentation

```bash
cd cours-devops
npm install
npm run build
# test en local avec http://127.0.0.1:3000
npm run start
```

## Édition avec rechargement automatique

```bash
# serveur Marp sur http://localhost:8080
npm run dev
```

## Aperçu des diapositives en PNG

```bash
# génère preview/*.png (nécessite Chrome/Chromium, voir CHROME_PATH)
npm run preview
```

## Édition avec VS Code

Avec l'extension [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode), lancer `npm install` une fois pour disposer du thème `geodata-paris` (thèmes déclarés dans `.vscode/settings.json`).

## Contrôles des liens

```bash
npm test
```
