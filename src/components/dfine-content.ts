import residence from '@/assets/residence.webp.asset.json';
import construction from '@/assets/construction.webp.asset.json';
export const photos = { residence: residence.url, construction: construction.url };
export const services = [
 { id: 'construcao', title: 'Construção civil', description: 'Da ideia ao espaço construído. Área de atuação ilustrativa, a confirmar pela empresa.', detail: 'Espaço preparado para apresentar o escopo das obras, as etapas de execução e os benefícios oferecidos pela Construtora Dfine.' },
 { id: 'planejamento', title: 'Planejamento de obras', description: 'Organização para cada etapa. Área de atuação ilustrativa, a confirmar pela empresa.', detail: 'Espaço para detalhar o planejamento, o acompanhamento de etapas e a organização dos recursos, após validação pela empresa.' },
 { id: 'reformas', title: 'Reformas e adequações', description: 'Novas possibilidades para os espaços. Área ilustrativa, a confirmar pela empresa.', detail: 'Conteúdo reservado para os tipos de reforma, intervenções e adequações efetivamente oferecidos pela empresa.' },
 { id: 'gerenciamento', title: 'Gerenciamento de obras', description: 'Uma visão integrada do projeto. Área de atuação ilustrativa, a confirmar pela empresa.', detail: 'Espaço preparado para explicar as atividades de gerenciamento, o escopo de acompanhamento e os benefícios confirmados pela empresa.' },
];
export const projects = [
 { id: 'residencial', title: 'Arquitetura residencial', category: 'Residencial', image: photos.residence, description: 'Referência visual de uma residência contemporânea. Imagem gerada para ilustrar a apresentação do portfólio; não representa uma obra realizada pela Dfine.' },
 { id: 'obra', title: 'Construção em evolução', category: 'Construção', image: photos.construction, description: 'Referência visual de uma obra em execução. Imagem gerada para ilustrar a apresentação do portfólio; não representa uma obra realizada pela Dfine.' },
];
export function filterProjects(category: string) { return category === 'Todos' || !['Residencial', 'Construção'].includes(category) ? projects : projects.filter(project => project.category === category); }
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} | Construtora Dfine` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Construtora Dfine` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
