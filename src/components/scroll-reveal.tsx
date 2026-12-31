import { useEffect } from 'react';
import { useRouterState } from '@tanstack/react-router';

const revealTargets = [
  '.hero-content > *', '.page-intro .container > *', '.principles > div',
  '.section-heading', '.service-card', '.about-image', '.about-copy > *',
  '.portfolio-teaser > *', '.cta > div', '.cta > .button', '.values-grid > div',
  '.values-section .eyebrow', '.history > *', '.project-card',
  '.portfolio-toolbar', '.portfolio-notice', '.contact-grid > *', '.footer-grid > div',
].join(', ');

/** Progressive enhancement: content stays visible without JavaScript or motion support. */
export function ScrollReveal() {
  const pathname = useRouterState({ select: state => state.location.pathname });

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
        tracked.add(element);
        // Never hide content already in view, including restored scroll positions.
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter(child => child.matches(revealTargets))
          : [];
        element.style.setProperty('--reveal-delay', `${Math.max(0, siblings.indexOf(element)) % 3 * 65}ms`);
        element.classList.add('scroll-reveal');
        observer.observe(element);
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
      });
    };
  }, [pathname]);

  return null;
}