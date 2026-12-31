import { createFileRoute } from '@tanstack/react-router';
import { Hero, Principles, ServicesSection, AboutSection, PortfolioTeaser } from '@/components/dfine-sections';
import { CallToAction } from '@/components/dfine-layout';
import { pageHead } from '@/components/dfine-content';
export const Route = createFileRoute('/')({ head: () => pageHead('Engenharia para novos espaços', 'Construtora Dfine: regularização de imóveis, proteção contra incêndio, projetos, obras, laudos e vistorias.'), component: Home });
function Home() {return <><Hero/><Principles/><ServicesSection/><PortfolioTeaser/><AboutSection/><CallToAction/></>;}
