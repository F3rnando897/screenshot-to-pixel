import { createFileRoute } from '@tanstack/react-router';
import { Hero, Principles, ServicesSection, AboutSection, PortfolioTeaser } from '@/components/dfine-sections';
import { CallToAction } from '@/components/dfine-layout';
import { pageHead } from '@/components/dfine-content';
export const Route = createFileRoute('/')({ head: () => pageHead('Engenharia para novos espaços', 'Conheça a Construtora Dfine Engenharia Civil. Ideias, engenharia e novas possibilidades para seu próximo projeto.'), component: Home });
function Home() {return <><Hero/><Principles/><ServicesSection/><PortfolioTeaser/><AboutSection/><CallToAction/></>;}
