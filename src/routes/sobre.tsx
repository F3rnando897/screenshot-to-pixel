import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, AboutSection, Values } from '@/components/dfine-sections';
import { CallToAction } from '@/components/dfine-layout';
import { pageHead } from '@/components/dfine-content';
export const Route = createFileRoute('/sobre')({head:()=>pageHead('Sobre Nós','A Dfine transforma ideias em projetos seguros, funcionais e bem planejados, com responsabilidade técnica e atenção a cada detalhe.'),component:About});
function About(){return <><PageIntro label="Sobre Nós" title="Ideias de hoje. Espaços de amanhã." description="Projetos e serviços de engenharia desenvolvidos com responsabilidade técnica, precisão e atenção às necessidades de cada cliente."/><AboutSection full/><Values/><CallToAction/></>;}
