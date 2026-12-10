(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wa = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Textes de base
  // Slogan : le dernier mot (« Togo ») est souligné en vert anis
  const slogan = $('.js-slogan');
  const coupe = SITE.slogan.lastIndexOf(' ');
  slogan.innerHTML = `${esc(SITE.slogan.slice(0, coupe + 1))}<span class="souligne">${esc(SITE.slogan.slice(coupe + 1))}</span>`;
  $('.js-adresse').textContent = SITE.adresse;
  $('.js-bp').textContent = SITE.bp;
  $('.js-tel').textContent = SITE.telephone;
  $('.js-tel').href = 'tel:' + SITE.telephone.replace(/\s/g, '');
  $('.js-tel2').textContent = SITE.telephone2;
  $('.js-tel2').href = 'tel:' + SITE.telephone2.replace(/\s/g, '');
  $('.js-email').textContent = SITE.email;
  $('.js-email').href = 'mailto:' + SITE.email;
  $('.js-contact').textContent = SITE.contact;
  $('.js-horaires').textContent = SITE.horaires;
  $('.js-carte').src = SITE.carte;
  $('.js-portfolio').href = SITE.portfolio;
  $('.js-annee').textContent = new Date().getFullYear();
  $$('.js-wa').forEach((a) => {
    a.href = wa('Bonjour ANTEOR, je souhaite des informations sur vos produits.');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Mot du directeur
  const dg = DIRECTEUR;
  $('.js-dg-portrait').innerHTML = dg.photo
    ? `<img src="${esc(dg.photo)}" alt="${esc(dg.nom)}, ${esc(dg.titre)}" width="480" height="600" loading="lazy">${dg.credit ? `<small class="directeur__credit">${esc(dg.credit)}</small>` : ''}`
    : `<div class="directeur__initiales" role="img" aria-label="${esc(dg.nom)}"><span>${esc(dg.initiales)}</span></div>`;
  $('.js-dg-message').innerHTML = dg.message ? dg.message.split('\n').filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('') : '';
  $('.js-dg-citation').textContent = `« ${dg.citation} »`;
  $('.js-dg-contexte').textContent = dg.contexte;
  $('.js-dg-lien').textContent = dg.source;
  $('.js-dg-lien').href = dg.lien;
  $('.js-dg-nom').textContent = dg.nom;
  $('.js-dg-titre').textContent = dg.titre;
  $('.js-dg-parcours').textContent = dg.parcours;

  // Gammes
  $('.js-gammes').innerHTML = GAMMES.map((g) =>
    `<article class="carte-gamme"><img src="${g.image}" alt="" width="600" height="450" loading="lazy"><div class="carte-gamme__corps"><h3>${esc(g.titre)}</h3><p>${esc(g.texte)}</p></div></article>`).join('');

  // Produits + filtres
  const types = ['Tous', ...new Set(PRODUITS.map((p) => p.type))];
  const filtres = $('.js-filtres');
  filtres.innerHTML = types.map((t, i) => `<button class="filtre${i ? '' : ' actif'}" data-type="${esc(t)}">${esc(t)}</button>`).join('');
  // « Prix sur demande » n'est pas affiché : le lien dit déjà « Demander le prix »
  const aPrix = (p) => p.prix && !/sur demande/i.test(p.prix);
  const afficher = (type) => {
    const liste = type === 'Tous' ? PRODUITS : PRODUITS.filter((p) => p.type === type);
    $('.js-produits').innerHTML = liste.map((p) => `
      <article class="produit">
        <img class="produit__img" src="${p.image}" alt="${esc(p.nom)}" width="736" height="460" loading="lazy">
        <div class="produit__corps">
        <span class="etiquette">${esc(p.type)}</span>
        <h3>${esc(p.nom)}</h3>
        <p>${esc(p.texte)}</p>
        <div class="produit__bas">
          ${aPrix(p) ? `<span class="prix">${esc(p.prix)}</span>` : ''}
          <a class="lien-wa" target="_blank" rel="noopener" href="${wa(`Bonjour ANTEOR, je suis intéressé(e) par : ${p.nom}. Pouvez-vous m'envoyer le prix et la disponibilité ?`)}">${aPrix(p) ? 'Commander' : 'Demander le prix'}</a>
        </div>
        </div>
      </article>`).join('');
    document.dispatchEvent(new CustomEvent('produits:maj'));
  };
  filtres.addEventListener('click', (e) => {
    const b = e.target.closest('.filtre');
    if (!b) return;
    $$('.filtre', filtres).forEach((x) => x.classList.toggle('actif', x === b));
    afficher(b.dataset.type);
  });
  afficher('Tous');

  // Vidéos : miniature d'abord, lecteur YouTube chargé seulement au clic
  $$('.js-youtube').forEach((a) => { a.href = SITE.youtube; });
  $$('.js-facebook').forEach((a) => { a.href = SITE.facebook; });
  $$('.js-linkedin').forEach((a) => { a.href = SITE.linkedin; });
  $('.js-videos').innerHTML = VIDEOS.map((v) => `
    <article class="video">
      <button class="video__lecteur" data-id="${esc(v.id)}" aria-label="Lire la vidéo : ${esc(v.titre)}">
        <img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy">
        <span class="video__play" aria-hidden="true"></span>
        <span class="video__duree">${esc(v.duree)}</span>
      </button>
      <h3>${esc(v.titre)}</h3>
    </article>`).join('');
  $('.js-videos').addEventListener('click', (e) => {
    const b = e.target.closest('.video__lecteur');
    if (!b) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    b.replaceWith(f);
  });

  // Vidéo TikTok à la une
  if (typeof TIKTOK !== 'undefined' && TIKTOK.id) {
    const t = TIKTOK;
    $('.js-tiktok-image').src = t.image;
    $('.js-tiktok-duree').textContent = t.duree;
    $('.js-tiktok-compte').textContent = `TikTok · ${t.compte}`;
    $('.js-tiktok-titre').textContent = t.titre;
    $('.js-tiktok-texte').textContent = t.texte;
    $('.js-tiktok-lien').href = t.lien;
    // TikTok bloque souvent la lecture intégrée (surtout sur téléphone) : la miniature
    // ouvre donc la vidéo sur TikTok, dans l'application si elle est installée.
    const lecteur = $('.js-tiktok-lecteur');
    lecteur.href = t.lien;
    lecteur.setAttribute('aria-label', `Voir la vidéo sur TikTok : ${t.titre}`);
  } else {
    $('.js-tiktok').remove();
  }

  // Actualités
  $('.js-actus').innerHTML = ACTUALITES.map((a) =>
    `<article class="actu"><time class="actu__date">${esc(a.date)}</time><div><h3>${esc(a.titre)}</h3><p>${esc(a.texte)}</p>${a.lien ? `<a class="actu__lien" href="${esc(a.lien)}" target="_blank" rel="noopener">Lire l'article (${esc(a.source)})</a>` : ''}</div></article>`).join('');

  // FAQ
  $('.js-faq').innerHTML = FAQ.map((f) =>
    `<details class="faq"><summary>${esc(f.q)}</summary><p>${esc(f.r)}</p></details>`).join('');

  // Formulaire -> WhatsApp
  $('.js-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const msg = `Bonjour ANTEOR,\nNom : ${d.get('nom')}\nBesoin : ${d.get('besoin')}\nVille : ${d.get('ville') || '-'}\n${d.get('message') || ''}`;
    window.open(wa(msg), '_blank', 'noopener');
  });

  // Menu mobile
  const burger = $('.burger'), menu = $('.menu');
  burger.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', ouvert);
  });
  $$('.menu a').forEach((a) => a.addEventListener('click', () => { menu.classList.remove('ouvert'); burger.setAttribute('aria-expanded', 'false'); }));

  // Lien du menu souligné selon la section affichée
  const liens = $$('.menu a[href^="#"]');
  const sections = liens.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const marquer = (id) => liens.forEach((a) => {
    const oui = a.getAttribute('href') === '#' + id;
    a.classList.toggle('actif', oui);
    a.setAttribute('aria-current', oui ? 'true' : 'false');
  });
  if ('IntersectionObserver' in window) {
    const zone = { rootMargin: '-45% 0px -50% 0px' };
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => { if (e.isIntersecting) marquer(e.target.id); });
    }, zone);
    sections.forEach((s) => obs.observe(s));
    new IntersectionObserver(([e]) => { if (e.isIntersecting) marquer(''); }, zone).observe($('#accueil'));
  }

  // Chiffres du haut de page : compteur qui monte une seule fois quand la ligne entre à l'écran.
  // Le texte final est déjà dans le HTML (visible sans JavaScript et avec mouvement réduit).
  const comptes = $$('.js-compte');
  if (comptes.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const milliers = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); // 1420 -> 1 420
    // Tous les chiffres passent à leur valeur de départ en même temps, puis montent l'un après l'autre
    const preparer = (el) => {
      const texte = el.textContent;
      const fin = parseInt(texte.replace(/\D/g, ''), 10);
      const debut = parseInt(el.dataset.debut || '0', 10);
      const format = el.dataset.debut ? String : milliers; // une année s'écrit sans espace
      el.style.minWidth = el.getBoundingClientRect().width + 'px'; // largeur fixe : rien ne bouge autour
      el.textContent = format(debut);
      return () => {
        const duree = 1600, t0 = performance.now();
        const pas = (t) => {
          const p = Math.min((t - t0) / duree, 1);
          const e = 1 - Math.pow(1 - p, 4);
          el.textContent = p < 1 ? format(Math.round(debut + (fin - debut) * e)) : texte;
          if (p < 1) requestAnimationFrame(pas); else el.style.minWidth = '';
        };
        requestAnimationFrame(pas);
      };
    };
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((en) => {
        if (!en.isIntersecting) return;
        obs.unobserve(en.target);
        $$('.js-compte', en.target).map(preparer).forEach((lancer, i) => setTimeout(lancer, i * 120));
      });
    }, { threshold: 0.4 });
    obs.observe($('.hero__chiffres'));
  }

  // Carrousel de présentation sous la photo : fondu lent, points, pause.
  // Mouvement réduit : pas de défilement automatique, les points restent.
  const defile = $('.js-defile');
  if (defile) {
    const diapos = SITE.accroche;
    const zone = $('.js-diapos', defile);
    const points = $('.js-points', defile);
    const pause = $('.js-pause', defile);
    zone.innerHTML = diapos.map((t, i) => `<p class="defile__diapo" role="group" aria-roledescription="diapositive" aria-label="${i + 1} sur ${diapos.length}">${esc(t)}</p>`).join('');
    points.innerHTML = diapos.map((_, i) => `<button type="button" class="defile__point" aria-label="Afficher le message ${i + 1}"></button>`).join('');
    const lesDiapos = $$('.defile__diapo', zone);
    const lesPoints = $$('.defile__point', points);
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let actuel = 0, minuteur = 0, enPause = calme, survol = false;
    const montrer = (n) => {
      actuel = (n + diapos.length) % diapos.length;
      lesDiapos.forEach((d, i) => { d.classList.toggle('actif', i === actuel); d.setAttribute('aria-hidden', i !== actuel); });
      lesPoints.forEach((b, i) => b.setAttribute('aria-current', i === actuel ? 'true' : 'false'));
    };
    const relancer = () => {
      clearInterval(minuteur);
      zone.setAttribute('aria-live', enPause ? 'polite' : 'off'); // pas d'annonce à chaque changement automatique
      if (!enPause && !survol) minuteur = setInterval(() => montrer(actuel + 1), 6000);
    };
    const majPause = () => {
      defile.classList.toggle('en-pause', enPause);
      pause.setAttribute('aria-label', enPause ? 'Relancer le défilement' : 'Mettre en pause le défilement');
      relancer();
    };
    lesPoints.forEach((b, i) => b.addEventListener('click', () => { montrer(i); relancer(); }));
    pause.addEventListener('click', () => { enPause = !enPause; majPause(); });
    defile.addEventListener('mouseenter', () => { survol = true; relancer(); });
    defile.addEventListener('mouseleave', () => { survol = false; relancer(); });
    defile.addEventListener('focusin', () => { survol = true; relancer(); });
    defile.addEventListener('focusout', (e) => { if (!defile.contains(e.relatedTarget)) { survol = false; relancer(); } });
    document.addEventListener('visibilitychange', () => { survol = document.hidden; relancer(); });
    montrer(0);
    majPause();
  }

  // Titre du haut de page : une lumière vert anis suit la souris sur les lettres.
  // Souris seulement ; rien sur écran tactile ni si le visiteur demande moins d'animations.
  const titre = $('.hero__titre');
  if (titre && matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    let lueur = null, image = 0, px = 0, py = 0;
    const placer = () => {
      image = 0;
      const r = lueur.getBoundingClientRect();
      lueur.style.setProperty('--lx', `${px - r.left}px`);
      lueur.style.setProperty('--ly', `${py - r.top}px`);
    };
    titre.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const h1 = $('h1', titre);
      if (h1.querySelector('.ligne')) return; // l'entrée du titre (lignes masquées) n'est pas finie
      if (!lueur) {
        lueur = document.createElement('div');
        lueur.className = 'hero__lueur';
        lueur.setAttribute('aria-hidden', 'true');
        lueur.innerHTML = h1.innerHTML;
        titre.appendChild(lueur);
      }
      px = e.clientX; py = e.clientY;
      titre.classList.add('allume');
      if (!image) image = requestAnimationFrame(placer);
    });
    titre.addEventListener('pointerleave', () => titre.classList.remove('allume'));
  }
})();
