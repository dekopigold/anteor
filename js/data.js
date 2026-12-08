// =============================================================
//  ANTEOR SAS, Groupe Savana (Togo) : tout le contenu modifiable est ici.
//  Les mentions « à confirmer » viennent de sources publiques non
//  vérifiées par le client : voir la liste dans README.md.
// =============================================================

const SITE = {
  nom: 'ANTEOR SAS',
  sousTitre: 'Groupe Savana',
  depuis: 2008,
  formeJuridique: 'SAS',
  badge: 'Nouveau siège à Adidogomé',
  slogan: 'Semences, protection des cultures et nutrition des plantes au Togo',
  accroche:
    "ANTEOR SAS, filiale du groupe Savana, fournit depuis 2008 des semences de qualité, des produits de protection des cultures et des engrais aux agriculteurs, aux coopératives et aux revendeurs. Nous proposons aussi des solutions de traitement de l'eau et des produits chimiques pour l'industrie.",
  whatsapp: '22891815726',          // WhatsApp indiqué par East-West Seed (à confirmer)
  telephone: '+228 91 81 57 26',
  telephone2: '+228 97 73 91 98',
  email: 'anteor.togo@gmail.com',   // à confirmer : adresse toujours utilisée ?
  adresse: 'Adidogomé, Lomé (adresse précise à confirmer)',
  bp: '04 BP 530 Lomé, Togo',
  contact: 'Christopher Dégboèvi, directeur général',
  horaires: 'à confirmer',
  carte: 'https://www.google.com/maps?q=Adidogom%C3%A9+Lom%C3%A9+Togo&output=embed',
  portfolio: 'https://dekopigold.github.io/portfolio/'
};

const GAMMES = [
  { titre: 'Semences', image: 'img/photos/gamme-semences.webp', texte: 'Semences améliorées de maïs et semences maraîchères. ANTEOR distribue au Togo les semences East-West Seed.' },
  { titre: 'Protection des cultures', image: 'img/photos/gamme-insecticides.webp', texte: "Insecticides, herbicides et fongicides, dont des solutions contre la chenille légionnaire d'automne." },
  { titre: 'Nutrition des plantes', image: 'img/photos/gamme-fongicides.webp', texte: 'Engrais pour nourrir les cultures vivrières et maraîchères.' },
  { titre: 'Biocontrôle', image: 'img/photos/gamme-biocontrole.webp', texte: "Pièges contre les mouches des fruits et produits d'origine biologique." },
  { titre: 'Eau et industrie', image: 'img/photos/gamme-herbicides.webp', texte: "Solutions de traitement de l'eau, produits chimiques et équipements pour l'industrie." }
];

const PRODUITS = [
  {
    nom: 'EMACOT 050 WG',
    image: 'img/photos/produit-emacot.webp',
    type: 'Insecticide',
    texte: "Insecticide à base d'emamectine benzoate, utilisé contre la chenille légionnaire d'automne. ANTEOR l'a présenté au MITA 2024.",
    prix: 'Prix sur demande'
  },
  {
    nom: 'Piège M3',
    image: 'img/photos/produit-piege-m3.webp',
    type: 'Biocontrôle',
    texte: 'Piège contre les mouches des fruits des genres Ceratitis et Bactrocera, à installer dans les vergers.',
    prix: 'Prix sur demande'
  },
  {
    nom: 'Piège INVADER',
    image: 'img/photos/produit-piege-invader.webp',
    type: 'Biocontrôle',
    texte: 'Un second piège contre les mêmes mouches des fruits. Nous vous indiquons lequel des deux convient à votre verger.',
    prix: 'Prix sur demande'
  },
  {
    nom: 'Maïs hybride SEMAX5',
    image: 'img/photos/produit-semax5.webp',
    type: 'Semence',
    texte: "Essayé en 2022 dans une ferme-école de Tsévié. Récolte vers 100 jours. Les plants ont bien résisté à la verse et les feuilles, encore vertes à la récolte, servent de fourrage.",
    prix: 'Prix sur demande'
  }
];

const ACTUALITES = [
  {
    date: '2 décembre 2026',
    titre: 'Inauguration du nouveau siège à Adidogomé',
    texte: "ANTEOR SAS a inauguré son nouveau siège à Adidogomé, au nord-ouest de Lomé, avec un entrepôt de 1 420 m². Le site rapproche l'entreprise des producteurs et facilite les livraisons.",
    lien: 'https://flambeaudesdemocrates.com/articles/togo-un-nouveau-siege-pour-rapprocher-anteor-des-producteurs/',
    source: 'Flambeau des Démocrates'
  },
  {
    date: '2024',
    titre: 'ANTEOR au MITA 2024',
    texte: "Sur notre stand, nous avons présenté l'insecticide EMACOT 050 WG contre la chenille légionnaire et les pièges M3 et INVADER contre les mouches des fruits."
  },
  {
    date: 'Avril à juillet 2022',
    titre: 'Essai du maïs SEMAX5 à Tsévié',
    texte: "L'essai a eu lieu dans une ferme-école de la préfecture du Zio, avec l'ICAT Zio. Le maïs a été cultivé sans engrais et a supporté une période sèche."
  }
];

const FAQ = [
  { q: 'Où acheter les produits Savana au Togo ?', r: 'Chez ANTEOR SAS, au nouveau siège d’Adidogomé à Lomé.' },
  { q: 'Vendez-vous aux coopératives et aux projets ?', r: 'Oui. Envoyez-nous sur WhatsApp vos cultures, les superficies et les quantités voulues, et nous vous faisons un devis.' },
  { q: 'Livrez-vous à l’intérieur du pays ?', r: 'Zones et conditions de livraison à confirmer. Écrivez-nous sur WhatsApp en indiquant votre ville.' },
  { q: 'Pouvez-vous nous conseiller sur un traitement ?', r: 'Oui. Indiquez la culture et le problème observé, avec une photo si possible.' }
];
