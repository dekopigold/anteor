// =============================================================
//  Catalogue produits d'ANTEOR (page produits.html).
//  Source : catalogue du groupe Savana (savana-france.com et catalogue
//  PDF 2023) pour les noms et les matières actives. Les descriptions
//  sont rédigées pour ANTEOR, elles ne reprennent pas les textes Savana.
//
//  IMPORTANT : la présence d'un produit ici ne prouve ni qu'il est vendu
//  par ANTEOR, ni qu'il est homologué au Togo. Liste à faire valider par
//  ANTEOR avant la mise en ligne : retirer ce qui n'est pas vendu, ajouter
//  le numéro d'homologation dans `homologation` quand il est connu.
//
//  Champs : nom, gamme (voir GAMMES_CATALOGUE), ma (matière active),
//  cultures (voir CULTURES), texte, togo (true = déjà présenté au Togo
//  par ANTEOR : salon, vidéo, essai), homologation (numéro, facultatif),
//  image (photo du produit, facultatif : WebP 640 × 400 px, moins de 60 Ko,
//  à ranger dans img/produits/). Sans image, la fiche reste en texte seul.
//
//  Écartés volontairement (à ne pas ajouter sans avis d'ANTEOR) :
//  produits à base d'atrazine, de diuron, de chlorpyriphos ou de
//  profénofos (interdits ou classés très dangereux dans la région),
//  antiacridiens et produits pour le bois.
// =============================================================

const GAMMES_CATALOGUE = [
  'Insecticides', 'Fongicides', 'Herbicides', 'Traitement de semences',
  'Nutrition et biostimulants', 'Biocontrôle', 'Semences', 'Stockage et hygiène'
];

const CULTURES = ['Maïs', 'Riz', 'Coton', 'Cacao et café', 'Maraîchage', 'Fruitiers', 'Vivriers', 'Grains stockés'];

const CATALOGUE = [
  // --- Insecticides contre les chenilles
  { nom: 'EMACOT 050 WG', image: 'img/photos/produit-emacot.webp', gamme: 'Insecticides', ma: 'Émamectine benzoate 50 g/kg', cultures: ['Maïs', 'Maraîchage', 'Coton'], togo: true,
    texte: "Granulés à diluer contre la chenille légionnaire d'automne et les autres chenilles. Présenté par ANTEOR au MITA 2024." },
  { nom: 'EMACOT 019 EC', gamme: 'Insecticides', ma: 'Émamectine benzoate', cultures: ['Maïs', 'Maraîchage'],
    texte: 'Version liquide de la même matière active, pour les chenilles des cultures maraîchères et du maïs.' },
  { nom: 'EMACOT PRO 300 WG', gamme: 'Insecticides', ma: 'Émamectine benzoate', cultures: ['Maïs', 'Maraîchage'],
    texte: 'Formulation concentrée contre les chenilles, pour les fortes infestations.' },
  { nom: 'EMARON', gamme: 'Insecticides', ma: 'Émamectine benzoate + lufénuron', cultures: ['Maïs', 'Maraîchage'],
    texte: 'Associe une action rapide et un régulateur de croissance qui bloque la mue des larves.' },
  { nom: 'TEMA', gamme: 'Insecticides', ma: 'Émamectine benzoate + téflubenzuron', cultures: ['Maïs', 'Maraîchage'],
    texte: 'Double action contre les chenilles : effet choc et arrêt du développement des larves.' },
  { nom: 'INDOXAN 50 EC', gamme: 'Insecticides', ma: 'Indoxacarbe', cultures: ['Maraîchage', 'Coton'],
    texte: 'Contre les chenilles des légumes et du coton. Utile en alternance pour limiter les résistances.' },
  { nom: 'INDOXAN PRO', gamme: 'Insecticides', ma: 'Indoxacarbe', cultures: ['Maraîchage', 'Coton'],
    texte: "Formulation renforcée de l'indoxacarbe contre les chenilles." },
  { nom: 'SPINOCUR 480 SC', gamme: 'Insecticides', ma: 'Spinosad', cultures: ['Maraîchage', 'Fruitiers', 'Maïs'],
    texte: "Matière active d'origine naturelle (fermentation), contre les chenilles et les thrips." },
  { nom: 'XANGO 480 SC', gamme: 'Insecticides', ma: 'Flubendiamide', cultures: ['Maraîchage', 'Coton', 'Maïs'],
    texte: 'Contre les chenilles foreuses et défoliatrices, avec une bonne tenue sur le feuillage.' },
  { nom: 'BIO K 16', gamme: 'Biocontrôle', ma: 'Bacillus thuringiensis', cultures: ['Maraîchage', 'Maïs'],
    texte: 'Insecticide biologique à base de bactérie, actif sur les jeunes chenilles qui le consomment.' },
  { nom: 'BIO K 32', gamme: 'Biocontrôle', ma: 'Bacillus thuringiensis', cultures: ['Maraîchage', 'Maïs'],
    texte: 'Version plus concentrée du BIO K, pour les chenilles des légumes et du maïs.' },

  // --- Insecticides contre les piqueurs-suceurs
  { nom: 'BENJI 250 SP', gamme: 'Insecticides', ma: 'Acétamipride', cultures: ['Maraîchage', 'Fruitiers', 'Vivriers'],
    texte: 'Contre les pucerons, les mouches blanches et les autres insectes piqueurs.' },
  { nom: 'BENJI 700 WG', gamme: 'Insecticides', ma: 'Acétamipride', cultures: ['Maraîchage', 'Fruitiers', 'Vivriers'],
    texte: 'Acétamipride en granulés concentrés, contre les insectes piqueurs-suceurs.' },
  { nom: 'JAZZFIRE 500 WG', gamme: 'Insecticides', ma: 'Flonicamide', cultures: ['Maraîchage', 'Fruitiers'],
    texte: "Coupe l'alimentation des pucerons et des mouches blanches en quelques heures." },
  { nom: 'IMIDA 30 EC', gamme: 'Insecticides', ma: 'Imidaclopride', cultures: ['Maraîchage', 'Vivriers'],
    texte: 'Insecticide systémique contre les insectes piqueurs.' },
  { nom: 'PACHA 25 EC', gamme: 'Insecticides', ma: 'Acétamipride + lambda-cyhalothrine', cultures: ['Maraîchage', 'Vivriers', 'Coton'],
    texte: 'Deux matières actives pour toucher à la fois les piqueurs et les chenilles.' },
  { nom: 'PACHA ULTRA', gamme: 'Insecticides', ma: 'Acétamipride + lambda-cyhalothrine', cultures: ['Maraîchage', 'Vivriers', 'Coton'],
    texte: 'Version renforcée du PACHA, à large spectre.' },
  { nom: 'TAMEGA 25 EC', gamme: 'Insecticides', ma: 'Deltaméthrine', cultures: ['Maraîchage', 'Vivriers'],
    texte: 'Pyréthrinoïde à effet de choc rapide sur de nombreux insectes.' },
  { nom: 'CYGA 50 EC', gamme: 'Insecticides', cultures: ['Maraîchage', 'Vivriers'],
    texte: 'Insecticide de contact à large spectre. Matière active à confirmer avec ANTEOR.' },
  { nom: 'ALPHACYGA', gamme: 'Insecticides', cultures: ['Maraîchage', 'Vivriers'],
    texte: 'Insecticide de contact pour les cultures vivrières et maraîchères. Matière active à confirmer.' },
  { nom: 'BIOPIQ', gamme: 'Biocontrôle', ma: 'Matrine (extrait végétal)', cultures: ['Maraîchage', 'Fruitiers'],
    texte: "Insecticide d'origine végétale contre les pucerons et les autres piqueurs." },

  // --- Coton
  { nom: 'EMACOT TRIO', gamme: 'Insecticides', ma: 'Émamectine benzoate en association', cultures: ['Coton'],
    texte: "Programme coton : trois modes d'action contre les chenilles et les piqueurs du cotonnier." },
  { nom: 'EMACOT A 112 EC', gamme: 'Insecticides', cultures: ['Coton'],
    texte: 'Contre le complexe chenilles et piqueurs du cotonnier. Composition à confirmer.' },
  { nom: 'INDOXAN DUO', gamme: 'Insecticides', ma: 'Indoxacarbe en association', cultures: ['Coton'],
    texte: 'Association pour les traitements de la floraison et de la capsulaison du coton.' },
  { nom: 'EMIR FORT', gamme: 'Insecticides', cultures: ['Coton'],
    texte: 'Insecticide du programme coton. Composition à confirmer avec ANTEOR.' },
  { nom: 'EMIR ULTRA', gamme: 'Insecticides', cultures: ['Coton'],
    texte: 'Insecticide du programme coton. Composition à confirmer avec ANTEOR.' },
  { nom: 'IMPERATOR', gamme: 'Insecticides', ma: 'Cyhalodiamide', cultures: ['Coton'],
    texte: 'Diamide récente contre les chenilles de la capsule.' },
  { nom: 'ABALAM', gamme: 'Insecticides', cultures: ['Coton'],
    texte: 'Contre les acariens et les insectes du cotonnier. Composition à confirmer.' },
  { nom: 'EMABA', gamme: 'Insecticides', cultures: ['Coton'],
    texte: 'Contre les chenilles et les acariens du cotonnier. Composition à confirmer.' },

  // --- Cacao
  { nom: 'WASHER 40 EC', gamme: 'Insecticides', ma: 'Alphacyperméthrine + acétamipride', cultures: ['Cacao et café'],
    texte: 'Contre les mirides et les autres insectes du cacaoyer.' },
  { nom: 'BLACK OUT', gamme: 'Fongicides', ma: 'Métalaxyl-M + oxyde de cuivre', cultures: ['Cacao et café'],
    texte: 'Protège les cabosses contre la pourriture brune.' },
  { nom: 'FONGIPRO 820 WG', gamme: 'Fongicides', ma: 'Cymoxanil + oxychlorure de cuivre', cultures: ['Cacao et café', 'Maraîchage'],
    texte: 'Action préventive et curative contre la pourriture brune et le mildiou.' },

  // --- Acaricides et nématicides
  { nom: 'ETOILE 150 WP', gamme: 'Insecticides', ma: 'Étoxazole', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Acaricide contre les œufs et les jeunes stades des acariens.' },
  { nom: 'ETOILE 30 EC', gamme: 'Insecticides', ma: 'Étoxazole', cultures: ['Maraîchage', 'Fruitiers'],
    texte: "Acaricide liquide à base d'étoxazole." },
  { nom: 'ACARIUS 18 EC', gamme: 'Insecticides', ma: 'Abamectine', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Contre les acariens et les mineuses des feuilles.' },
  { nom: 'ESSEM 800 WG', gamme: 'Fongicides', ma: 'Soufre', cultures: ['Maraîchage', 'Fruitiers'],
    texte: "Soufre mouillable contre l'oïdium, avec un effet sur les acariens." },
  { nom: 'NEMA B2', gamme: 'Insecticides', ma: 'Abamectine', cultures: ['Maraîchage'],
    texte: 'Nématicide contre les nématodes à galles des racines.' },
  { nom: 'NEMGUARD GR', gamme: 'Biocontrôle', ma: "Extrait d'ail", cultures: ['Maraîchage'],
    texte: "Nématicide d'origine naturelle en granulés, à apporter au sol." },
  { nom: 'NEMGUARD L', gamme: 'Biocontrôle', ma: "Extrait d'ail", cultures: ['Maraîchage'],
    texte: "Nématicide d'origine naturelle en liquide, à appliquer par l'irrigation." },

  // --- Fongicides
  { nom: 'MANGA PLUS', gamme: 'Fongicides', ma: 'Mancozèbe 800 g/kg', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Fongicide de contact préventif contre le mildiou et les taches foliaires.' },
  { nom: 'MANGA SUPER', gamme: 'Fongicides', ma: 'Mancozèbe 800 g/kg', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Mancozèbe pour la protection régulière des légumes et des fruitiers.' },
  { nom: 'AZOX 250 SC', gamme: 'Fongicides', ma: 'Azoxystrobine', cultures: ['Maraîchage', 'Fruitiers', 'Riz'],
    texte: 'Fongicide systémique à large spectre.' },
  { nom: 'AZOX PRO 800 WG', gamme: 'Fongicides', ma: 'Azoxystrobine', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Azoxystrobine en granulés concentrés.' },
  { nom: 'DIFENOSAV 250 EC', gamme: 'Fongicides', ma: 'Difénoconazole', cultures: ['Maraîchage', 'Fruitiers'],
    texte: "Contre l'alternariose, la cercosporiose et l'anthracnose." },
  { nom: 'FONGICUR 50 EC', gamme: 'Fongicides', ma: 'Hexaconazole', cultures: ['Maraîchage', 'Fruitiers'],
    texte: "Fongicide systémique contre l'oïdium et les taches foliaires." },
  { nom: 'FONGSIN', gamme: 'Fongicides', ma: 'Thiophanate-méthyl', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Fongicide systémique contre les pourritures et les taches.' },
  { nom: 'HIPRO', gamme: 'Fongicides', ma: 'Iprodione', cultures: ['Maraîchage'],
    texte: 'Contre la pourriture grise et les maladies des semis.' },
  { nom: 'PROLEV', gamme: 'Fongicides', ma: 'Propamocarbe', cultures: ['Maraîchage'],
    texte: 'Contre la fonte des semis et le mildiou des légumes.' },
  { nom: 'TALO 720 SC', gamme: 'Fongicides', ma: 'Chlorothalonil', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Fongicide de contact à large spectre.' },
  { nom: 'IDEFIX', gamme: 'Fongicides', ma: 'Hydroxyde de cuivre', cultures: ['Maraîchage', 'Fruitiers', 'Cacao et café'],
    texte: 'Cuivre contre les maladies bactériennes et fongiques.' },

  // --- Herbicides
  { nom: 'NICOMAÏS 40 SC', gamme: 'Herbicides', ma: 'Nicosulfuron', cultures: ['Maïs'],
    texte: 'Désherbant de post-levée du maïs contre les graminées et certaines feuilles larges.' },
  { nom: 'NICOMAÏS 750 WG', gamme: 'Herbicides', ma: 'Nicosulfuron', cultures: ['Maïs'],
    texte: 'Nicosulfuron en granulés, pour le désherbage du maïs.' },
  { nom: 'NICOMAÏS DUO 100 OD', gamme: 'Herbicides', ma: 'Nicosulfuron + mésotrione', cultures: ['Maïs'],
    texte: 'Deux matières actives pour un désherbage plus complet du maïs.' },
  { nom: 'MESOKA 480 SC', gamme: 'Herbicides', ma: 'Mésotrione', cultures: ['Maïs'],
    texte: 'Contre les mauvaises herbes à feuilles larges dans le maïs.' },
  { nom: 'SAPHIR 30 OD', gamme: 'Herbicides', ma: 'Rimsulfuron', cultures: ['Maïs'],
    texte: 'Désherbant de post-levée du maïs. Aussi vendu sous le nom RAMSES.' },
  { nom: 'RUBIS 100 SC', gamme: 'Herbicides', ma: 'Bispyribac-sodium', cultures: ['Riz'],
    texte: 'Désherbant du riz contre les graminées, les cypéracées et les feuilles larges.' },
  { nom: 'RUBIS SUPER 250 WP', gamme: 'Herbicides', ma: 'Bispyribac-sodium', cultures: ['Riz'],
    texte: 'Bispyribac en poudre mouillable pour les rizières.' },
  { nom: 'XALIS 225 OD', gamme: 'Herbicides', ma: 'Cyhalofop-butyl + penoxsulame', cultures: ['Riz'],
    texte: 'Désherbant complet du riz. Aussi vendu sous le nom LYSA.' },
  { nom: 'OXO', gamme: 'Herbicides', ma: 'Oxadiazon', cultures: ['Riz', 'Maraîchage'],
    texte: 'Désherbant de prélevée, appliqué avant la sortie des mauvaises herbes.' },
  { nom: 'METONYX 960 EC', gamme: 'Herbicides', ma: 'S-métolachlore', cultures: ['Maïs', 'Coton', 'Vivriers'],
    texte: 'Désherbant de prélevée contre les graminées annuelles.' },
  { nom: 'PENDISTAR', gamme: 'Herbicides', ma: 'Pendiméthaline', cultures: ['Maïs', 'Coton', 'Maraîchage'],
    texte: 'Désherbant de prélevée pour garder la parcelle propre au démarrage.' },
  { nom: 'ZAMZAL 70 EC', gamme: 'Herbicides', cultures: ['Vivriers'],
    texte: 'Désherbant des légumineuses (arachide, niébé, soja). Matière active à confirmer.' },
  { nom: 'OXI 240 EC', gamme: 'Herbicides', cultures: ['Maraîchage'],
    texte: "Désherbant sélectif de l'oignon." },
  { nom: 'MALIK', gamme: 'Herbicides', cultures: ['Coton', 'Vivriers', 'Maraîchage'],
    texte: 'Anti-graminées de post-levée pour les cultures à feuilles larges. Matière active à confirmer.' },
  { nom: 'BENTAGO', gamme: 'Herbicides', cultures: ['Riz', 'Vivriers'],
    texte: 'Contre les cypéracées et les feuilles larges.' },
  { nom: 'DEKAT-D', gamme: 'Herbicides', ma: '2,4-D', cultures: ['Maïs', 'Riz'],
    texte: 'Contre les mauvaises herbes à feuilles larges dans les céréales.' },
  { nom: 'FINISH 360 SL', gamme: 'Herbicides', ma: 'Glyphosate 360 g/L', cultures: ['Vivriers', 'Fruitiers'],
    texte: 'Herbicide total pour nettoyer la parcelle avant le semis ou entre les rangs des plantations.' },
  { nom: 'FINISH 68 SG', gamme: 'Herbicides', ma: 'Glyphosate', cultures: ['Vivriers', 'Fruitiers'],
    texte: 'Glyphosate en granulés solubles, facile à doser et à transporter.' },
  { nom: 'GENGIS 200 SL', gamme: 'Herbicides', ma: 'Glufosinate-ammonium', cultures: ['Vivriers', 'Fruitiers'],
    texte: 'Herbicide total de contact, à action rapide.' },

  // --- Traitement de semences et régulateurs
  { nom: 'MOMTAZ 45 WS', gamme: 'Traitement de semences', cultures: ['Maïs', 'Coton', 'Riz', 'Vivriers'],
    texte: 'Protège les semences et les jeunes plants contre les insectes du sol et les champignons.' },
  { nom: 'MOMTAZ PRO', gamme: 'Traitement de semences', cultures: ['Maïs', 'Coton', 'Riz', 'Vivriers'],
    texte: 'Version renforcée du MOMTAZ pour le traitement des semences.' },
  { nom: 'MOMTAZ FLO', gamme: 'Traitement de semences', cultures: ['Maïs', 'Coton', 'Riz', 'Vivriers'],
    texte: 'Traitement de semences en liquide, pour un enrobage régulier.' },
  { nom: 'MEMPHIS 750 WS', gamme: 'Traitement de semences', cultures: ['Maïs', 'Vivriers'],
    texte: 'Poudre pour le traitement des semences. Composition à confirmer avec ANTEOR.' },
  { nom: 'MATURAPHON', gamme: 'Nutrition et biostimulants', ma: 'Éthéphon', cultures: ['Fruitiers'],
    texte: "Régulateur de croissance, utilisé notamment pour l'induction florale de l'ananas." },
  { nom: 'MEPRO 250 SL', gamme: 'Nutrition et biostimulants', ma: 'Chlorure de mépiquat', cultures: ['Coton'],
    texte: 'Régulateur qui freine la croissance végétative du cotonnier au profit des capsules.' },

  // --- Biocontrôle et pièges
  { nom: 'Piège M3', image: 'img/photos/produit-piege-m3.webp', gamme: 'Biocontrôle', cultures: ['Fruitiers', 'Maraîchage'], togo: true,
    texte: 'Station-appât contre les mouches des fruits, à suspendre dans les vergers. Présenté au MITA 2024.' },
  { nom: 'Piège INVADER', image: 'img/photos/produit-piege-invader.webp', gamme: 'Biocontrôle', ma: 'Méthyl eugénol + spinosad', cultures: ['Fruitiers'], togo: true,
    texte: 'Attire et élimine les mâles des mouches des fruits pour faire baisser leur nombre dans le verger.' },
  { nom: 'INVADER-B-LOK', gamme: 'Biocontrôle', ma: 'Méthyl eugénol', cultures: ['Fruitiers'],
    texte: 'Bloc attractif longue durée contre les mouches des fruits de la mangue et des agrumes.' },

  // --- Nutrition et biostimulants
  { nom: 'SMARTFOIL', image: 'img/photos/produit-smartfoil.webp', gamme: 'Nutrition et biostimulants', ma: 'Métabolites de levure', cultures: ['Maraîchage', 'Maïs', 'Fruitiers', 'Vivriers'], togo: true,
    texte: "Biostimulant qui aide les plantes à supporter la chaleur et le manque d'eau." },
  { nom: "MYCO'SOL", gamme: 'Nutrition et biostimulants', ma: 'Champignons mycorhiziens', cultures: ['Maraîchage', 'Maïs', 'Fruitiers', 'Vivriers'], togo: true,
    texte: "Améliore l'enracinement et l'absorption de l'eau et des éléments nutritifs." },
  { nom: 'NEUTRAFLORE', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Biostimulant pour la vie du sol et la vigueur des plantes. Composition à confirmer.' },
  { nom: 'FOLIGA C', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers', 'Vivriers'],
    texte: 'Engrais foliaire pour corriger rapidement les carences en cours de culture.' },
  { nom: 'FOLIGA D', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers', 'Vivriers'],
    texte: 'Engrais foliaire de la gamme FOLIGA, pour un autre stade de la culture. Formule à confirmer.' },
  { nom: 'FOLIGA P', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers', 'Vivriers'],
    texte: 'Engrais foliaire de la gamme FOLIGA. Formule à confirmer.' },
  { nom: 'NUTRIGA ASN 26 N', gamme: 'Nutrition et biostimulants', cultures: ['Maïs', 'Riz', 'Maraîchage'],
    texte: "Engrais azoté (26 % d'azote) pour la croissance des feuilles." },
  { nom: 'NUTRIGA SKM 14 K', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Engrais potassique (14 %) pour le grossissement et la qualité des fruits.' },
  { nom: 'NUTRIGA SKM 32 K', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Engrais potassique concentré (32 %).' },
  { nom: 'NUTRIGA SOP 50 K', gamme: 'Nutrition et biostimulants', ma: 'Sulfate de potassium, 50 % K₂O', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Sulfate de potassium soluble, adapté aux cultures sensibles au chlore.' },
  { nom: 'NUTRIGA TRIPLE 17', gamme: 'Nutrition et biostimulants', ma: 'NPK 17-17-17', cultures: ['Maïs', 'Maraîchage', 'Vivriers'],
    texte: 'Engrais complet équilibré pour la fumure de fond.' },
  { nom: 'NUTRIGA PRODUCTION', gamme: 'Nutrition et biostimulants', cultures: ['Maraîchage', 'Fruitiers'],
    texte: 'Engrais de la gamme NUTRIGA pour la phase de production. Formule à confirmer.' },
  { nom: 'WETTER', gamme: 'Nutrition et biostimulants', cultures: ['Maïs', 'Riz', 'Coton', 'Maraîchage', 'Fruitiers'],
    texte: 'Adjuvant à ajouter à la bouillie pour mieux mouiller et couvrir le feuillage.' },

  // --- Semences
  { nom: 'Maïs hybride SEMAX5', image: 'img/photos/produit-semax5.webp', gamme: 'Semences', cultures: ['Maïs'], togo: true,
    texte: "Essayé en 2022 à Tsévié avec l'ICAT Zio : récolte vers 100 jours, bonne tenue contre la verse." },
  { nom: 'Tomate DIVA F1', image: 'img/photos/produit-diva.webp', gamme: 'Semences', cultures: ['Maraîchage'], togo: true,
    texte: 'Tomate hybride East-West Seed suivie par ANTEOR dans des parcelles du sud du Togo.' },
  { nom: 'Piment PIQUANTE RED F1', gamme: 'Semences', cultures: ['Maraîchage'], togo: true,
    texte: "Piment hybride présenté par ANTEOR lors d'une journée au champ." },
  { nom: 'Tomate EQUATOR F1', gamme: 'Semences', cultures: ['Maraîchage'],
    texte: 'Tomate hybride du catalogue Savana.' },
  { nom: 'Piment FARIMA F1', gamme: 'Semences', cultures: ['Maraîchage'],
    texte: 'Piment hybride du catalogue Savana.' },

  // --- Stockage et hygiène
  { nom: 'PROTEGRAIN 16 DP', gamme: 'Stockage et hygiène', cultures: ['Grains stockés'],
    texte: 'Poudre pour protéger les céréales et les légumineuses stockées contre les charançons. Aussi appelé PROTECT DP.' },
  { nom: 'ALADIN', gamme: 'Stockage et hygiène', ma: "Phosphure d'aluminium", cultures: ['Grains stockés'],
    texte: 'Fumigant pour les stocks de grains. Usage réservé aux applicateurs formés.' },
  { nom: 'PERMEKILL', gamme: 'Stockage et hygiène', cultures: ['Grains stockés'],
    texte: 'Insecticide pour les magasins, les entrepôts et les locaux. Composition à confirmer.' },
  { nom: 'BIOKILL', gamme: 'Stockage et hygiène', cultures: [],
    texte: "Insecticide pour l'hygiène des locaux et la santé publique. Composition à confirmer." },
  { nom: 'CAF-X GEL', gamme: 'Stockage et hygiène', cultures: [],
    texte: 'Gel appât contre les cafards, à placer dans les recoins.' }
];
