import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, ServicesSection } from '@/components/define-sections';
import { CallToAction } from '@/components/define-layout';
import { pageHead, photos } from '@/components/define-content';
export const Route = createFileRoute('/servicos')({head:()=>pageHead('Serviços','Regularização de imóveis, proteção contra incêndio, projetos arquitetônicos e estruturais, obras, reformas, laudos e vistorias.'),component:Services});
function Services(){return <><PageIntro label="Serviços" title="Engenharia para cada etapa do seu projeto." description="Conheça as áreas de atuação da Define: regularização de imóveis, proteção contra incêndio, projetos, obras, reformas, laudos e vistorias."/><div className="container services-cover"><img src={photos.construction} alt="Obra em execução — imagem ilustrativa"/><span className="photo-caption">Imagem ilustrativa</span></div><ServicesSection full/><CallToAction/></>;}
