# ANTEOR – Groupe SAVANA (Togo) · site vitrine

Site vitrine d'ANTEOR, distributeur des produits SAVANA au Togo depuis 2008 (protection des cultures, semences, biocontrôle). Une seule page, pensée pour le téléphone, contact et commande par WhatsApp avec message prérempli.

## Pour… / Modifier

| Pour… | Modifier |
|---|---|
| Téléphone, WhatsApp, e-mail, adresse, horaires | `js/data.js` → `SITE` |
| Ajouter / retirer un produit, mettre un prix | `js/data.js` → `PRODUITS` (`prix: '10 000 F'`) |
| Gammes (insecticides, herbicides…) | `js/data.js` → `GAMMES` |
| Page produits complète (`produits.html`) : ajouter / retirer un produit, numéro d'homologation | `js/catalogue.js` → `CATALOGUE` (champ `homologation`, `togo: true` pour le badge « Déjà présenté au Togo », `image` pour la photo : WebP 640 × 400 px, moins de 60 Ko, dans `img/produits/`) |
| Mot du directeur (photo, message, citation) | `js/data.js` → `DIRECTEUR` : `photo` (chemin de l'image), `credit` (crédit affiché sous la photo, vide si c'est une photo d'ANTEOR), `message` (un paragraphe par ligne) |
| Actualités | `js/data.js` → `ACTUALITES` |
| Vidéos YouTube affichées | `js/data.js` → `VIDEOS` (identifiant de la vidéo, titre, durée) |
| Questions fréquentes | `js/data.js` → `FAQ` (et le bloc FAQPage dans `index.html`) |
| Couleurs | `css/style.css` → `:root` |
| Après chaque modification du CSS ou du JS | Augmenter `?v=` dans `index.html` (ex. `?v=3`) pour que les téléphones chargent la nouvelle version |
| Photos | `img/photos/` (WebP). Retouche : recadrage, contraste +6 %, saturation +5 %, ton légèrement chaud, netteté |
| Image d'aperçu WhatsApp / Facebook | `img/apercu-partage.jpg` (1200 × 630) |
| Titre Google, description, adresse du site | `<head>` de `index.html` + `sitemap.xml` + `robots.txt` |

## À demander au client

- [x] Forme juridique : SAS (article du 2 décembre 2026)
- [ ] WhatsApp : le site utilise le **+228 91 81 57 26** (liste des distributeurs East-West Seed). Le confirmer, ainsi que le +228 97 73 91 98
- [ ] Adresse précise du nouveau siège à Adidogomé (repère, rue) et position GPS
- [ ] Contact affiché : Christopher Dégboèvi, directeur général. Faut-il un autre contact commercial ?
- [ ] E-mail affiché : christopher.degboevi@anteor-togo.com (page Facebook). Le domaine anteor-togo.com n'affiche plus de site : vérifier que l'e-mail fonctionne
- [ ] Horaires d'ouverture
- [ ] Fichier original du logo ANTEOR (SVG ou PNG haute définition). Le logo du site (img/anteor-icone.svg, deux feuilles vertes) est redessiné d'après la photo de profil Facebook en 113 px : à remplacer par l'original. Ancienne note : Le site utilise le logo officiel du groupe Savana (baobab dans l'Afrique, vert #00A467), repris de savana-france.com et visible sur la façade du siège : accord du client à obtenir
- [ ] Photo de groupe de l'inauguration (section « ANTEOR et le groupe Savana ») : © Flambeau des Démocrates, créditée. Même démarche que la photo aérienne
- [ ] Photo aérienne du siège en haut de page : © Flambeau des Démocrates, créditée sur le site. Demander à ANTEOR l'original (souvent commandé par l'entreprise) ou l'autorisation du journal avant la mise en avant officielle
- [ ] Photos réelles : boutique, équipe, champs d'essai, emballages des produits (les photos actuelles sont des images d'illustration)
- [ ] Droits d'utilisation des photos d'illustration (banques d'images) à vérifier avant mise en ligne
- [ ] Liste complète des produits homologués et prix (ou garder « Prix sur demande »)
- [ ] **Avant la mise en ligne de `produits.html`** : faire valider par ANTEOR la liste de `js/catalogue.js` (101 produits repris du catalogue Savana). Retirer ce qui n'est pas vendu ou pas homologué au Togo, ajouter les numéros d'homologation, confirmer les matières actives marquées « à confirmer »
- [ ] Photos des produits (page produits) : demander au groupe Savana sa photothèque officielle (photos d'emballage) avec l'accord pour le site d'ANTEOR. Seuls 6 produits ont une photo pour l'instant
- [ ] Livraison : zones et conditions
- [ ] Liens Facebook / TikTok / LinkedIn
- [ ] Logo : la chaîne YouTube utilise un ancien logo « Groupe Savana » (deux feuilles vertes). Le site garde le baobab, logo actuel du groupe visible sur le siège. Confirmer lequel utiliser
- [ ] Confirmer « présent dans 16 pays » pour le groupe Savana

- [ ] Photo du directeur général : le site affiche pour l'instant sa photo au pupitre lors de l'inauguration (© Flambeau des Démocrates, créditée sous la photo, img/photos/directeur-general.webp). Demander un vrai portrait (format vertical, bonne lumière) ou l'accord du journal
- [ ] Mot du directeur : texte rédigé ou validé par lui. En attendant, le site affiche sa phrase publique de l'inauguration, avec la source

## Sources utilisées (décembre 2026)

- Flambeau des Démocrates (décembre 2026) : inauguration du siège d'Adidogomé le 2 décembre 2026, entrepôt de 1 420 m², DG Christopher Dégboèvi, activités, groupe présent dans 16 pays
- East-West Seed, liste des distributeurs : Anteor SAS, WhatsApp +228 91 81 57 26 / +228 97 73 91 98
- GoAfricaOnline : fiche ANTEOR SAS (ancien site anteor-togo.com, hors ligne)
- Page Facebook ANTEOR SAS -Groupe Savana (facebook.com/ANTEOR) : téléphone 91 81 57 26, e-mail, activités (dont contrôle non destructif et chaussures de sécurité), logo
- LinkedIn : ANTEOR GROUPE SAVANA
- Chaîne YouTube ANTEOR SAS : Groupe Savana (@anteorsasgroupesavana3684) : présentation (engrais, biostimulants, appui technique dans les régions), produits DIVA F1, ANITA F1, PIQUANTE RED F1, JOLY RED, SMARTFOIL, BIOSOL / MYCO'SOL
- savana-france.com : logo officiel du groupe (img/savana-logo.svg, img/savana-icone.svg)

- savana-france.com, page distributeurs Togo : ANTEOR (2008), adresse, contact, gammes
- COSAF, article MITA 2024 : ANTEOR filiale du groupe SAVANA, EMACOT 050 WG, pièges M3 et INVADER
- Tampa Express (août 2022) : essais du maïs SEMAX5 à Tsévié avec l'ICAT Zio
- Le Journal des Entreprises, Xerfi, AgroPages : présentation du groupe SAVANA (France, 2004)

Le potentiel de rendement de 12,4 t/ha annoncé pour SEMAX5 n'est pas affiché : c'est un chiffre du promoteur, à valider par le client.

## Technique

HTML, CSS et JavaScript sans compilation. Seule bibliothèque : GSAP 3.15.1 (avec ScrollTrigger et SplitText), copiée dans `js/vendor/` pour ne dépendre d'aucun CDN. Les animations sont dans `js/animations.js` : si GSAP ne charge pas, ou si le téléphone demande moins d'animations, tout le contenu reste affiché normalement. `index.html`, `css/style.css`, `js/data.js`, `js/main.js`, `img/`. Pas d'`alert()`/`confirm()`.

Tester en local : `py -m http.server 8080 --directory anteor` puis http://localhost:8080 (vérifier à 375 px et sur ordinateur).

Publier sur GitHub Pages (compte `dekopigold`) : créer le dépôt `anteor`, pousser sur `main`, le workflow `.github/workflows/static.yml` déploie. Adresse : https://dekopigold.github.io/anteor/
- Animations : `css/animations-pme.css` et `js/animations-pme.js` (sans bibliothèque, environ 4 Ko compressés), réglés sur la balise `<script>` en bas de `index.html` et `produits.html`. Ajoutés : bouton magnétique, halo qui suit la souris et carte inclinée (cartes des activités, produits, actualités), curseur personnalisé, menu déroulant des gammes sous « Produits », bouton retour en haut. Les quatre effets liés à la souris ne tournent que sur ordinateur, et rien ne bouge si le téléphone demande moins d'animations. Le reste (menu collant, apparition au défilement, défilement doux, survol) existait déjà.

## Google

1. Search Console : ajouter la propriété, vérifier avec la balise HTML dans le `<head>`.
2. Envoyer `sitemap.xml`.
3. Inspection d'URL → demander l'indexation.
4. Google Business Profile : à créer par le client (fiche « ANTEOR – Produits phytosanitaires, Djidjolé »).
