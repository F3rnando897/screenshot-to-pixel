import { createFileRoute } from '@tanstack/react-router';
import { Hero, Principles, ServicesSection, AboutSection, PortfolioTeaser } from '@/components/define-sections';
import { CallToAction } from '@/components/define-layout';
import { pageHead } from '@/components/define-content';
export const Route = createFileRoute('/')({ head: () => pageHead('Engenharia para novos espaços', 'Construtora Define: regularização de imóveis, proteção contra incêndio, projetos, obras, laudos e vistorias.'), component: Home });
function Home() {return <><Hero/><Principles/><ServicesSection/><PortfolioTeaser/><AboutSection/><CallToAction/></>;}
