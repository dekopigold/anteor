// =============================================================
//  Animations GSAP (ScrollTrigger + SplitText), sobres.
//  - Une seule entrée au chargement : le titre du haut de page.
//  - Ensuite les blocs glissent de quelques pixels en entrant à
//    l'écran, sans jamais être cachés (pas d'opacité à 0) : une
//    capture de la page entière montre tout.
//  - Aucune boucle. Rien ne bouge si le téléphone demande moins
//    d'animations, et le site reste entier si GSAP ne charge pas.
// =============================================================
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mm = gsap.matchMedia();
  const EASE = 'power3.out';

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.defaults({ ease: EASE, duration: 0.6 });

    // --- En-tête : se range quand on descend, revient quand on remonte
    const entete = $('.entete');
    ScrollTrigger.create({
      start: 160,
      end: 'max',
      onUpdate: (self) => {
        if ($('.menu').classList.contains('ouvert')) return;
        gsap.to(entete, { yPercent: self.direction === 1 ? -100 : 0, duration: 0.3, overwrite: true });
      }
    });

    // --- Haut de page : le titre monte ligne par ligne, une seule fois
    const h1 = $('.hero h1');
    const split = SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'ligne' });
    gsap.timeline({ delay: 0.1 })
      .from(split.lines, { yPercent: 100, duration: 0.8, stagger: 0.06 })
      .from('.hero__photo', { y: 16, duration: 0.8, clearProps: 'transform' }, 0.1)
      .add(() => split.revert());

    // --- Blocs : petit glissement vers le haut à l'entrée, une fois
    const glisse = (selecteur, decalage = 16) => {
      const cibles = $$(selecteur);
      if (!cibles.length) return;
      ScrollTrigger.batch(cibles, {
        start: 'top 92%',
        once: true,
        onEnter: (lot) => gsap.from(lot, { y: decalage, stagger: 0.05, duration: 0.5, clearProps: 'transform' })
      });
    };
    glisse('main section:not(.hero) h2:not(.sr-only)', 12);
    glisse('.directeur__portrait, .directeur__citation, .directeur__signature');
    glisse('.carte-gamme');
    glisse('.produit');
    glisse('.vedette, .video');
    glisse('.actu', 12);
    glisse('.formulaire');

    // Produits : léger glissement après un changement de filtre
    const apresFiltre = () => {
      gsap.from('.produit', { y: 10, stagger: 0.04, duration: 0.35, clearProps: 'transform' });
      ScrollTrigger.refresh();
    };
    document.addEventListener('produits:maj', apresFiltre);

    // Positions recalculées quand les images ou une réponse de la FAQ changent la hauteur
    window.addEventListener('load', () => ScrollTrigger.refresh());
    $$('.faq').forEach((d) => d.addEventListener('toggle', () => ScrollTrigger.refresh()));

    return () => {
      split.revert();
      document.removeEventListener('produits:maj', apresFiltre);
    };
  });
})();
