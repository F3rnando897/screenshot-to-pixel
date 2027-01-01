import { useEffect, useState } from 'react';

const revealTargets = [
  '.hero-content > *', '.page-intro .container > *', '.principles > div',
  '.section-heading', '.service-card', '.about-image', '.about-copy > *',
  '.portfolio-teaser > *', '.cta > div', '.cta > .button', '.values-grid > div',
  '.values-section .eyebrow', '.history > *', '.project-card',
  '.portfolio-toolbar', '.portfolio-notice', '.services-cover',
  '.contact-grid > div > *', '.contact-form > *', '.footer-grid > div',
].join(', ');

/** Progressive enhancement: content stays visible without JavaScript or motion support. */
export function ScrollReveal() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;

    const tracked = new Set<HTMLElement>();
    const reveal = (element: HTMLElement) => {
      element.classList.add('scroll-revealed');
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target as HTMLElement);
      }
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });

    const register = () => {
      document.querySelectorAll<HTMLElement>(revealTargets).forEach(element => {
        if (tracked.has(element)) return;
        // Animate each block once, without stacking movement on its children.
        if (element.parentElement?.closest(revealTargets)) return;
        tracked.add(element);
        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter(child => child.matches(revealTargets))
          : [];
        element.style.setProperty('--reveal-delay', `${Math.max(0, siblings.indexOf(element)) % 3 * 65}ms`);
        if (element.matches('.about-image, .services-cover, .portfolio-teaser > img')) {
          element.style.setProperty('--reveal-scale', '.985');
        }
        element.classList.add('scroll-reveal');
        // Already passed blocks stay readable when the browser restores scrolling.
        if (element.getBoundingClientRect().bottom <= 0) reveal(element);
        else observer.observe(element);
      });
    };

    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement) {
        const element = event.target.closest<HTMLElement>('.scroll-reveal');
        if (element) reveal(element);
      }
    };
    const onPreferenceChange = () => {
      if (preference.matches) tracked.forEach(reveal);
    };
    register();
    const mutations = new MutationObserver(register);
    const main = document.getElementById('conteudo');
    if (main) mutations.observe(main, { childList: true, subtree: true });
    document.addEventListener('focusin', onFocus);
    preference.addEventListener('change', onPreferenceChange);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener('focusin', onFocus);
      preference.removeEventListener('change', onPreferenceChange);
      tracked.forEach(element => {
        element.classList.remove('scroll-reveal', 'scroll-revealed');
        element.style.removeProperty('--reveal-delay');
        element.style.removeProperty('--reveal-scale');
      });
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true" data-testid="reading-progress" style={{ transform: `scaleX(${progress})` }} />;
}