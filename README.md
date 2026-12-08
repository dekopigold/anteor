# ANTEOR – Groupe SAVANA (Togo) · site vitrine

Site vitrine d'ANTEOR, distributeur des produits SAVANA au Togo depuis 2008 (protection des cultures, semences, biocontrôle). Une seule page, pensée pour le téléphone, contact et commande par WhatsApp avec message prérempli.

## Pour… / Modifier

| Pour… | Modifier |
|---|---|
| Téléphone, WhatsApp, e-mail, adresse, horaires | `js/data.js` → `SITE` |
| Ajouter / retirer un produit, mettre un prix | `js/data.js` → `PRODUITS` (`prix: '10 000 F'`) |
| Gammes (insecticides, herbicides…) | `js/data.js` → `GAMMES` |
| Actualités | `js/data.js` → `ACTUALITES` |
| Questions fréquentes | `js/data.js` → `FAQ` (et le bloc FAQPage dans `index.html`) |
| Couleurs | `css/style.css` → `:root` |
| Photos | `img/photos/` (WebP). Retouche : recadrage, contraste +6 %, saturation +5 %, ton légèrement chaud, netteté |
| Image d'aperçu WhatsApp / Facebook | `img/apercu-partage.jpg` (1200 × 630) |
| Titre Google, description, adresse du site | `<head>` de `index.html` + `sitemap.xml` + `robots.txt` |

## À demander au client

- [ ] Forme juridique exacte : SARL (article 2022) ou SAS (COSAF 2024) ?
- [ ] Le **+228 91 63 14 05** est-il sur WhatsApp ? Sinon, quel numéro WhatsApp ?
- [ ] Jeannette ATCHIKITI est-elle toujours la personne de contact ? Christopher Dégboévi (directeur commercial en 2022) à afficher ?
- [ ] Horaires d'ouverture
- [ ] Logo officiel (clair et foncé) – le logo actuel est provisoire
- [ ] Photos réelles : boutique, équipe, champs d'essai, emballages des produits (les photos actuelles sont des images d'illustration)
- [ ] Droits d'utilisation des photos d'illustration (banques d'images) à vérifier avant mise en ligne
- [ ] Liste complète des produits homologués et prix (ou garder « Prix sur demande »)
- [ ] Livraison : zones et conditions
- [ ] Liens Facebook / TikTok / LinkedIn
- [ ] Position GPS exacte de la boutique (pour la carte)
- [ ] Accord pour citer le chiffre « ≈10 filiales SAVANA en Afrique » et le lien avec savana-france.com

## Sources utilisées (décembre 2026)

- savana-france.com, page distributeurs Togo : ANTEOR (2008), adresse, contact, gammes
- COSAF, article MITA 2024 : ANTEOR filiale du groupe SAVANA, EMACOT 050 WG, pièges M3 et INVADER
- Tampa Express (août 2022) : essais du maïs SEMAX5 à Tsévié avec l'ICAT Zio
- Le Journal des Entreprises, Xerfi, AgroPages : présentation du groupe SAVANA (France, 2004)

Le potentiel de rendement de 12,4 t/ha annoncé pour SEMAX5 n'est pas affiché : c'est un chiffre du promoteur, à valider par le client.

## Technique

HTML, CSS et JavaScript sans dépendance ni compilation. `index.html`, `css/style.css`, `js/data.js`, `js/main.js`, `img/`. Pas d'`alert()`/`confirm()`.

Tester en local : `py -m http.server 8080 --directory anteor` puis http://localhost:8080 (vérifier à 375 px et sur ordinateur).

Publier sur GitHub Pages (compte `dekopigold`) : créer le dépôt `anteor`, pousser sur `main`, le workflow `.github/workflows/static.yml` déploie. Adresse : https://dekopigold.github.io/anteor/

## Google

1. Search Console : ajouter la propriété, vérifier avec la balise HTML dans le `<head>`.
2. Envoyer `sitemap.xml`.
3. Inspection d'URL → demander l'indexation.
4. Google Business Profile : à créer par le client (fiche « ANTEOR – Produits phytosanitaires, Djidjolé »).
