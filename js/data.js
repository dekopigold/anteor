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
  slogan: 'Semences, protection des cultures et nutrition des plantes au Togo',
  // Carrousel sous la photo du haut de page : un message par diapositive.
  // Les deux premiers forment l'ancienne accroche ; le troisième reprend la section « À propos ».
  accroche: [
    'Filiale du groupe Savana, ANTEOR SAS approvisionne depuis 2008 en intrants les agriculteurs, les coopératives et les revendeurs togolais.',
    "Nous vendons aussi à l'industrie des produits chimiques et des solutions de traitement de l'eau.",
    'Nos techniciens suivent les producteurs dans les différentes régions du pays et les conseillent sur le choix des produits et leur emploi.',
  ],
  whatsapp: '22891815726',          // numéro de la page Facebook et de East-West Seed
  telephone: '+228 91 81 57 26',
  telephone2: '+228 97 73 91 98',
  email: 'christopher.degboevi@anteor-togo.com',   // indiqué sur la page Facebook ANTEOR
  adresse: 'Adidogomé, Lomé (adresse précise à confirmer)',
  bp: '04 BP 530 Lomé, Togo',
  contact: 'Christopher Dégboèvi, directeur général',
  horaires: 'à confirmer',
  youtube: 'https://www.youtube.com/@anteorsasgroupesavana3684',
  facebook: 'https://www.facebook.com/ANTEOR',
  linkedin: 'https://www.linkedin.com/in/anteor-groupe-savana-3b22282b3/',
  carte: 'https://www.google.com/maps?q=Adidogom%C3%A9+Lom%C3%A9+Togo&output=embed',
  portfolio: 'https://produits.pierredegboevi.com'
};

// Mot du directeur général.
// photo : mettre le chemin du portrait (ex. 'img/directeur.webp') quand il sera fourni.
// message : à remplacer par le texte validé par le directeur. En attendant, le site
// affiche sa déclaration publique lors de l'inauguration, avec sa source.
const DIRECTEUR = {
  nom: 'Christopher Dégboèvi',
  titre: 'Directeur général d’ANTEOR SAS',
  photo: 'img/photos/directeur-general.webp',
  credit: 'Photo © Flambeau des Démocrates',
  initiales: 'CD',
  parcours: "Ingénieur agroéconomiste, il était directeur commercial d'ANTEOR Togo avant d'en prendre la direction générale.",
  message: '',
  citation: 'Nous sommes une grande entreprise, à la dimension des grandes entreprises au niveau du Togo.',
  contexte: 'Inauguration du siège d’Adidogomé, 2 décembre 2026',
  source: 'Flambeau des Démocrates',
  lien: 'https://flambeaudesdemocrates.com/articles/togo-un-nouveau-siege-pour-rapprocher-anteor-des-producteurs/'
};

const GAMMES = [
  { titre: 'Semences', image: 'img/photos/gamme-semences.webp', texte: 'Maïs hybride SEMAX5 et semences maraîchères East-West Seed : tomates DIVA F1 et ANITA F1, piment PIQUANTE RED F1, betterave JOLY RED.' },
  { titre: 'Protection des cultures', image: 'img/photos/gamme-insecticides.webp', texte: "Insecticides, herbicides et fongicides, dont des solutions contre la chenille légionnaire d'automne." },
  { titre: 'Nutrition des plantes', image: 'img/photos/gamme-fongicides.webp', texte: 'Engrais et biostimulants, comme SMARTFOIL et BIOSOL / MYCO’SOL, pour nourrir les cultures et les aider à résister aux stress.' },
  { titre: 'Biocontrôle', image: 'img/photos/gamme-biocontrole.webp', texte: "Pièges contre les mouches des fruits et produits d'origine biologique." },
  { titre: 'Eau et industrie', image: 'img/photos/gamme-herbicides.webp', texte: "Traitement de l'eau, produits chimiques industriels, produits de contrôle non destructif et chaussures de sécurité." }
];

const PRODUITS = [
  {
    nom: 'Tomate DIVA F1',
    image: 'img/photos/produit-diva.webp',
    type: 'Semence',
    texte: "Variété de tomate East-West Seed suivie par ANTEOR dans des parcelles du sud du Togo, de la culture jusqu'à la récolte.",
    prix: 'Prix sur demande'
  },
  {
    nom: 'SMARTFOIL',
    image: 'img/photos/produit-smartfoil.webp',
    type: 'Biostimulant',
    texte: 'Biostimulant qui aide les cultures à supporter les stress abiotiques, comme la chaleur ou le manque d’eau, pour de meilleurs rendements.',
    prix: 'Prix sur demande'
  },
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

const VIDEOS = [
  { id: '-4Ko9cZoGVw', titre: "Produire SEMAX 5, c'est opter pour une bonne récolte", duree: '1:39' },
  { id: 'R2pE8k16-5I', titre: 'La tomate DIVA F1 en récolte au sud du Togo', duree: '2:20' },
  { id: '87KM0H0UceM', titre: 'SMARTFOIL contre les stress abiotiques', duree: '4:22' },
  { id: 'S8_txB19AJM', titre: 'Journée commentée sur le piment PIQUANTE RED F1', duree: '2:00' }
];

// Vidéo TikTok mise en avant dans la section vidéos (reportage d'un média, pas d'ANTEOR).
// La miniature est copiée dans le site et ouvre la vidéo sur TikTok.
const TIKTOK = {
  id: '7714963192740416807',
  compte: 'TogoPub',
  lien: 'https://www.tiktok.com/@togopubtiktok/video/7714963192740416807',
  image: 'img/photos/tiktok-inauguration.webp',
  titre: "L'inauguration du siège d'Adidogomé, filmée par TogoPub",
  texte: "Coupure du ruban et visite du nouveau siège d'ANTEOR et du groupe Savana, le 2 décembre 2026. Reportage du média togolais TogoPub, publié sur TikTok.",
  duree: '2:44'
};

const ACTUALITES = [
  {
    date: '2 décembre 2026',
    titre: 'Inauguration du nouveau siège à Adidogomé',
    texte: "ANTEOR SAS a inauguré son nouveau siège à Adidogomé, au nord-ouest de Lomé, avec un entrepôt de 1 420 m². L'objectif annoncé lors de l'inauguration : rapprocher les intrants des producteurs.",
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
  { q: 'Pouvez-vous nous conseiller sur un traitement ?', r: 'Oui. Indiquez la culture et le problème observé, avec une photo si possible.' },
  { q: 'Pourquoi acheter uniquement des produits homologués ?', r: 'Un produit homologué a été évalué par les autorités pour son efficacité sur les cultures et les ravageurs visés, et pour ses risques sur la santé et l’environnement. Son étiquette indique la dose, le délai avant récolte et les précautions à suivre. Les produits non homologués ou de contrebande n’offrent aucune de ces garanties et peuvent être contrefaits.' },
  { q: 'Comment vérifier qu’un produit est homologué ?', r: 'Regardez l’étiquette : elle doit être en français, indiquer le numéro d’homologation, la matière active, le fabricant et le mode d’emploi. Au Togo, la Direction de la Protection des Végétaux (ministère de l’Agriculture) peut confirmer le statut d’un produit. Vous pouvez aussi nous demander : nous vous montrons les références de chaque produit que nous vendons.' },
  { q: 'Qu’est-ce que l’homologation régionale en Afrique de l’Ouest ?', r: 'Les pays de la CEDEAO, avec la Mauritanie et le Tchad, ont harmonisé l’homologation des pesticides (règlement C/REG.3/05/2008). Le Comité Ouest-Africain d’Homologation des Pesticides (COAHP), appuyé par le CILSS, évalue les produits pour 17 États dont le Togo. Il prend progressivement le relais du Comité Sahélien des Pesticides (CSP), qui couvre les neuf pays du CILSS. Une autorisation régionale permet la vente dans chaque pays membre, sous le contrôle des autorités nationales.' },
  { q: 'Les produits de biocontrôle sont-ils aussi homologués ?', r: 'Oui. Les biopesticides (à base de micro-organismes, d’extraits de plantes ou de substances naturelles) suivent eux aussi une procédure d’homologation, avec une évaluation adaptée. Naturel ne veut pas dire sans règles : il faut respecter la dose et le mode d’emploi de l’étiquette.' },
  { q: 'Comment limiter les résidus de pesticides sur mes récoltes ?', r: 'Utilisez un produit homologué pour votre culture, à la dose indiquée, et respectez le délai avant récolte inscrit sur l’étiquette. Ne mélangez pas les produits sans conseil. Le biocontrôle aide à réduire les résidus, ce qui compte pour la vente sur les marchés et à l’export. Demandez-nous conseil pour construire un programme de traitement adapté.' }
];
