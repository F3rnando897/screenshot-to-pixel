import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, ServicesSection } from '@/components/dfine-sections';
import { CallToAction } from '@/components/dfine-layout';
import { pageHead, photos } from '@/components/dfine-content';
export const Route = createFileRoute('/servicos')({head:()=>pageHead('Serviços','Apresentação das áreas de atuação da Construtora Dfine. Conteúdo provisório sujeito à confirmação.'),component:Services});
function Services(){return <><PageIntro label="Serviços" title="Cada ideia merece um bom projeto." description="Explore a estrutura de apresentação dos serviços. As áreas abaixo são ilustrativas e serão validadas pela empresa."/><div className="container services-cover"><img src={photos.construction} alt="Obra em execução — imagem ilustrativa"/><span className="photo-caption">Imagem ilustrativa</span></div><ServicesSection full/><CallToAction/></>;}
