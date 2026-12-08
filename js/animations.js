// =============================================================
//  Animations GSAP (ScrollTrigger + SplitText).
//  Si GSAP ne se charge pas, ou si le visiteur a demandé moins
//  d'animations dans son téléphone, le site reste entièrement visible.
// =============================================================
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.defaults({ ease: 'power3.out', duration: 0.8 });

    // --- En-tête : arrive du haut, se cache quand on descend, revient quand on remonte
    const entete = $('.entete');
    gsap.from(entete, { yPercent: -100, duration: 0.6 });
    ScrollTrigger.create({
      start: 120,
      end: 'max',
      onUpdate: (self) => {
        if ($('.menu').classList.contains('ouvert')) return;
        gsap.to(entete, { yPercent: self.direction === 1 ? -100 : 0, duration: 0.35, ease: 'power2.out', overwrite: true });
      }
    });

    // --- Haut de page
    const h1 = $('.hero h1');
    const split = SplitText.create(h1, { type: 'words,lines', mask: 'lines', linesClass: 'ligne' });
    const intro = gsap.timeline({ delay: 0.15 });
    intro
      .from('.hero .badge', { autoAlpha: 0, y: 16, duration: 0.5 })
      .from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.04 }, '-=0.2')
      .from('.hero__texte', { autoAlpha: 0, y: 20 }, '-=0.55')
      .from('.hero__actions .btn', { autoAlpha: 0, y: 18, stagger: 0.1, duration: 0.6 }, '-=0.5')
      .fromTo('.hero__photo img',
        { clipPath: 'inset(0% 0% 0% 100% round 18px)', scale: 1.08 },
        { clipPath: 'inset(0% 0% 0% 0% round 18px)', scale: 1, duration: 1.3, ease: 'expo.out' }, 0.35)
      .from('.hero__photo figcaption', { autoAlpha: 0, y: 8, duration: 0.5 }, '-=0.6')
      // le découpage en mots n'est plus utile après l'intro : on le retire pour que le titre se replace bien si l'écran tourne
      .add(() => split.revert());

    // Léger effet de profondeur sur la photo du siège pendant le défilement
    gsap.to('.hero__photo', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // --- Titres et textes d'introduction des sections
    $$('main section:not(.hero) h2, .intro').forEach((el) => {
      gsap.from(el, { autoAlpha: 0, y: 30, scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

    // --- Paragraphes de présentation
    gsap.from('#apropos .deux-col > div:first-child p', {
      autoAlpha: 0, y: 24, stagger: 0.12,
      scrollTrigger: { trigger: '#apropos', start: 'top 75%' }
    });

    // --- Photos : dévoilement par le bas
    $$('#apropos .photo, .faq-grille .photo').forEach((img) => {
      gsap.fromTo(img,
        { clipPath: 'inset(100% 0% 0% 0% round 14px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: img, start: 'top 85%' } });
    });

    // --- Mot du directeur : portrait dévoilé, puis citation
    gsap.fromTo('.directeur__portrait > *',
      { clipPath: 'inset(100% 0% 0% 0% round 22px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: '#directeur', start: 'top 75%' } });
    gsap.from('.directeur__citation, .directeur__signature, .directeur__parcours', {
      autoAlpha: 0, x: 30, stagger: 0.15,
      scrollTrigger: { trigger: '#directeur', start: 'top 70%' }
    });

    // --- Cartes : apparition en cascade quand elles entrent à l'écran
    const cascade = (selecteur, depart = { y: 40 }) => {
      const cibles = $$(selecteur);
      if (!cibles.length) return;
      gsap.set(cibles, { autoAlpha: 0, ...depart });
      ScrollTrigger.batch(cibles, {
        start: 'top 90%',
        once: true,
        onEnter: (lot) => gsap.to(lot, { autoAlpha: 1, x: 0, y: 0, scale: 1, stagger: 0.1, duration: 0.7, overwrite: true })
      });
    };
    cascade('.fiche > div', { x: 30 });
    cascade('.carte-gamme');
    cascade('.filtres .filtre', { y: 12 });
    cascade('.video', { y: 30, scale: 0.97 });
    cascade('.actu', { x: -40 });
    cascade('.faq', { y: 16 });
    cascade('.coord > div', { y: 16 });
    cascade('.formulaire', { y: 40 });
    cascade('.note', { y: 10 });

    // Produits : cascade au premier passage, puis à chaque changement de filtre
    cascade('.produit', { y: 40 });
    const reAnimerProduits = () => {
      gsap.fromTo('.produit', { autoAlpha: 0, y: 24, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.5, overwrite: true });
    };
    document.addEventListener('produits:maj', reAnimerProduits);

    // --- Frise des actualités : le trait se dessine au fil du défilement
    gsap.fromTo('.frise', { '--trait': 0 }, {
      '--trait': 1, ease: 'none',
      scrollTrigger: { trigger: '.frise', start: 'top 80%', end: 'bottom 60%', scrub: true }
    });

    // --- Bouton WhatsApp : apparaît après l'intro, puis attire l'œil de temps en temps
    const wa = $('.wa-flottant');
    gsap.from(wa, { scale: 0, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)', delay: 1.6 });
    gsap.to(wa, {
      keyframes: { scale: [1, 1.12, 1, 1.08, 1] },
      duration: 1, ease: 'power1.inOut', repeat: -1, repeatDelay: 6, delay: 4
    });

    // Recalcul des positions une fois les images chargées
    window.addEventListener('load', () => ScrollTrigger.refresh());

    return () => {
      split.revert();
      document.removeEventListener('produits:maj', reAnimerProduits);
    };
  });
})();
