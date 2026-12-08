// =============================================================
//  ANTEOR, Groupe SAVANA (Togo) : tout le contenu modifiable est ici.
//  Les mentions « à confirmer » viennent de sources publiques non
//  vérifiées par le client : voir la liste dans README.md.
// =============================================================

const SITE = {
  nom: 'ANTEOR',
  sousTitre: 'Groupe SAVANA',
  depuis: 2008,
  formeJuridique: 'SARL (à confirmer)',
  badge: 'Djidjolé, Lomé',
  slogan: 'Produits phytosanitaires et semences SAVANA au Togo',
  accroche:
    "ANTEOR distribue au Togo les produits du groupe français SAVANA depuis 2008. Nous vendons des insecticides, herbicides, fongicides, traitements de semences et pièges de biocontrôle aux agriculteurs, aux coopératives et aux revendeurs.",
  whatsapp: '22891631405',          // à confirmer : numéro WhatsApp actif ?
  telephone: '+228 91 63 14 05',
  email: 'anteor.togo@gmail.com',
  adresse: 'Pavé Djidjolé, face au commissariat',
  bp: '04 BP 530 Lomé, Togo',
  contact: 'Jeannette ATCHIKITI',
  horaires: 'à confirmer',
  carte: 'https://www.google.com/maps?q=Djidjol%C3%A9+Lom%C3%A9+Togo&output=embed',
  portfolio: 'https://dekopigold.github.io/portfolio/'
};

const GAMMES = [
  { titre: 'Insecticides', image: 'img/photos/gamme-insecticides.webp', texte: "Contre les insectes ravageurs, dont la chenille légionnaire d'automne sur le maïs." },
  { titre: 'Herbicides', image: 'img/photos/gamme-herbicides.webp', texte: 'Pour désherber les parcelles avant le semis ou pendant la culture.' },
  { titre: 'Fongicides', image: 'img/photos/gamme-fongicides.webp', texte: 'Contre les maladies des plantes causées par des champignons.' },
  { titre: 'Traitement de semences', image: 'img/photos/gamme-semences.webp', texte: 'Protège la graine dans le sol jusqu’à la levée.' },
  { titre: 'Biocontrôle', image: 'img/photos/gamme-biocontrole.webp', texte: "Pièges contre les mouches des fruits et produits d'origine biologique." }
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
  { q: 'Où acheter les produits SAVANA au Togo ?', r: 'Chez ANTEOR, Pavé Djidjolé, face au commissariat, à Lomé.' },
  { q: 'Vendez-vous aux coopératives et aux projets ?', r: 'Oui. Envoyez-nous sur WhatsApp vos cultures, les superficies et les quantités voulues, et nous vous faisons un devis.' },
  { q: 'Livrez-vous à l’intérieur du pays ?', r: 'Zones et conditions de livraison à confirmer. Écrivez-nous sur WhatsApp en indiquant votre ville.' },
  { q: 'Pouvez-vous nous conseiller sur un traitement ?', r: 'Oui. Indiquez la culture et le problème observé, avec une photo si possible.' }
];
