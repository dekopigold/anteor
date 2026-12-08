// Page produits : filtres (gamme, culture, recherche) et bouton WhatsApp par produit.
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wa = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Recherche sans accents ni majuscules : « mais » trouve « Maïs »
  const plat = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  $$('.js-wa').forEach((a) => {
    a.href = wa('Bonjour ANTEOR, je souhaite des informations sur vos produits.');
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $('.js-annee').textContent = new Date().getFullYear();

  // Menu mobile
  const burger = $('.burger'), menu = $('.menu');
  burger.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', ouvert);
  });

  const PAR_PAGE = 20;
  const etat = { gamme: 'Toutes', culture: '', q: '', page: 1 };
  const presentes = GAMMES_CATALOGUE.filter((g) => CATALOGUE.some((p) => p.gamme === g));

  // Filtres de gamme (avec le nombre de produits)
  const zoneGammes = $('.js-gammes');
  zoneGammes.innerHTML = ['Toutes', ...presentes].map((g) =>
    `<button type="button" class="filtre${g === 'Toutes' ? ' actif' : ''}" data-gamme="${esc(g)}" aria-pressed="${g === 'Toutes'}">${esc(g)}</button>`).join('');
  zoneGammes.addEventListener('click', (e) => {
    const b = e.target.closest('.filtre');
    if (!b) return;
    etat.gamme = b.dataset.gamme;
    etat.page = 1;
    $$('.filtre', zoneGammes).forEach((x) => { x.classList.toggle('actif', x === b); x.setAttribute('aria-pressed', x === b); });
    afficher();
  });

  const choixCulture = $('.js-culture');
  choixCulture.innerHTML = '<option value="">Toutes les cultures</option>' + CULTURES.map((c) => `<option>${esc(c)}</option>`).join('');
  choixCulture.addEventListener('change', () => { etat.culture = choixCulture.value; etat.page = 1; afficher(); });

  const recherche = $('.js-recherche');
  recherche.addEventListener('input', () => { etat.q = plat(recherche.value.trim()); etat.page = 1; afficher(); });

  const carte = (p) => {
    const msg = `Bonjour ANTEOR, je suis intéressé(e) par : ${p.nom} (${p.gamme}). Est-il disponible et homologué au Togo ? Quel est le prix ?`;
    return `
    <article class="pcat${p.image ? ' pcat--photo' : ''}">
      ${p.image ? `<img class="pcat__img" src="${esc(p.image)}" alt="${esc(p.nom)}" width="640" height="400" loading="lazy" decoding="async">` : ''}
      <div class="pcat__haut">
        <span class="etiquette">${esc(p.gamme)}</span>
        ${p.togo ? '<span class="pcat__togo">Déjà présenté au Togo</span>' : ''}
      </div>
      <h3>${esc(p.nom)}</h3>
      ${p.ma ? `<p class="pcat__ma"><span>Matière active</span> ${esc(p.ma)}</p>` : ''}
      <p class="pcat__texte">${esc(p.texte)}</p>
      ${p.cultures.length ? `<p class="pcat__cultures">${p.cultures.map(esc).join(' · ')}</p>` : ''}
      ${p.homologation ? `<p class="pcat__homol">Homologation : ${esc(p.homologation)}</p>` : ''}
      <a class="pcat__wa" target="_blank" rel="noopener" href="${wa(msg)}">
        <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6z"/></svg>
        Prix et disponibilité
      </a>
    </article>`;
  };

  const grille = $('.js-catalogue'), compte = $('.js-compte'), vide = $('.js-vide'), pages = $('.js-pages');
  function afficher() {
    const liste = CATALOGUE.filter((p) =>
      (etat.gamme === 'Toutes' || p.gamme === etat.gamme) &&
      (!etat.culture || p.cultures.includes(etat.culture)) &&
      (!etat.q || plat([p.nom, p.ma, p.texte, p.gamme, ...p.cultures].join(' ')).includes(etat.q)));
    const total = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
    etat.page = Math.min(etat.page, total);
    const debut = (etat.page - 1) * PAR_PAGE;
    const visibles = liste.slice(debut, debut + PAR_PAGE);
    grille.innerHTML = visibles.map(carte).join('');
    compte.textContent = liste.length > PAR_PAGE
      ? `Produits ${debut + 1} à ${debut + visibles.length} sur ${liste.length}`
      : `${liste.length} produit${liste.length > 1 ? 's' : ''}`;
    pages.hidden = total < 2;
    pages.innerHTML = total < 2 ? '' : `
      <button type="button" class="btn btn--contour" data-page="${etat.page - 1}"${etat.page === 1 ? ' disabled' : ''}>← Précédent</button>
      <span class="cat-pages__num">Page ${etat.page} sur ${total}</span>
      <button type="button" class="btn" data-page="${etat.page + 1}"${etat.page === total ? ' disabled' : ''}>Suivant →</button>`;
    vide.hidden = liste.length > 0;
    if (!liste.length) {
      $('.js-wa-vide').href = wa(`Bonjour ANTEOR, je cherche un produit${etat.culture ? ' pour : ' + etat.culture : ''}${recherche.value ? ' (' + recherche.value + ')' : ''}. Que me conseillez-vous ?`);
    }
  }
  pages.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-page]');
    if (!b || b.disabled) return;
    etat.page = Number(b.dataset.page);
    afficher();
    // Revenir en haut de la liste (sous les filtres), pas en haut de la page
    $('.cat-outils').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Lien direct vers une gamme ou une culture : produits.html?culture=Maïs
  const params = new URLSearchParams(location.search);
  if (CULTURES.includes(params.get('culture'))) { etat.culture = params.get('culture'); choixCulture.value = etat.culture; }
  const g = params.get('gamme');
  if (presentes.includes(g)) $(`.filtre[data-gamme="${CSS.escape(g)}"]`, zoneGammes).click();
  else afficher();
})();
