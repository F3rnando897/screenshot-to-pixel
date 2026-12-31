import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, AboutSection, Values, SectionLabel } from '@/components/dfine-sections';
import { CallToAction } from '@/components/dfine-layout';
import { pageHead } from '@/components/dfine-content';
export const Route = createFileRoute('/sobre')({head:()=>pageHead('Sobre Nós','Apresentação institucional da Construtora Dfine Engenharia Civil.'),component:About});
function About(){return <><PageIntro label="Sobre Nós" title="Ideias de hoje. Espaços de amanhã." description="Conheça a Construtora Dfine Engenharia Civil."/><AboutSection full/><section className="container history section"><SectionLabel>NOSSA HISTÓRIA</SectionLabel><h2>Uma história a compartilhar.</h2><p>Este espaço está preparado para receber a trajetória da empresa, seus marcos e sua filosofia de trabalho. O conteúdo será publicado após o fornecimento e a aprovação das informações pela Construtora Dfine.</p><span className="notice">Conteúdo institucional a informar pela empresa.</span></section><Values/><CallToAction/></>;}
