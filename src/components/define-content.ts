import residence from '@/assets/residence.webp.asset.json';
import construction from '@/assets/construction.webp.asset.json';

export const photos = { residence: residence.url, construction: construction.url };

export const contact = {
 phone: '(15) 99817-0777',
 address: 'Avenida do Arrastão, 545 — Jardim Bonanza, Tietê — SP',
 whatsappUrl: 'https://wa.me/5515998170777',
};

export const services = [
 {
  id: 'regularizacao',
  title: 'Regularização de imóveis',
  description: 'Suporte técnico e burocrático para deixar seu imóvel em conformidade com as exigências legais.',
  detail: 'A Define cuida das etapas técnicas e dos trâmites necessários para a regularização de imóveis, do diagnóstico inicial à orientação para atualização dos registros.',
  points: [
   'Diagnóstico inicial e análise da situação atual do imóvel',
   'Levantamento e conferência da documentação necessária',
   'Elaboração de plantas, projetos técnicos e documentos exigidos',
   'Protocolo e acompanhamento de processos junto à Prefeitura',
   'Regularização de construções novas, ampliações e reformas',
   'Obtenção de certidões e gestão dos trâmites junto aos órgãos competentes',
   'Levantamento topográfico georreferenciado, planta, memorial descritivo e ART para usucapião urbana e rural',
  ],
 },
 {
  id: 'incendio',
  title: 'Proteção contra incêndio',
  description: 'Consultoria, projetos e execução para prevenção e regularização junto ao Corpo de Bombeiros.',
  detail: 'Soluções de prevenção e combate a incêndio para empresas, comércios, indústrias e edificações, com acompanhamento das etapas de licenciamento e regularização.',
  points: [
   'PPCI — Projeto de Prevenção e Proteção Contra Incêndio',
   'AVCB — assessoria para emissão e renovação do Auto de Vistoria do Corpo de Bombeiros',
   'CLCB — orientação e regularização para o Certificado de Licença do Corpo de Bombeiros',
   'Alvará de licenciamento e documentação necessária',
   'Regularização e adequação de edificações',
   'Sistemas fixos de combate a incêndio',
  ],
 },
 {
  id: 'arquitetonico',
  title: 'Projetos arquitetônicos',
  description: 'Projetos residenciais personalizados, do estudo preliminar ao projeto executivo.',
  detail: 'Projetos desenvolvidos para unir funcionalidade, estética e planejamento, considerando as necessidades e o estilo de vida de cada família.',
  points: [
   'Aproveitamento inteligente dos espaços',
   'Conforto, funcionalidade e harmonia dos ambientes',
   'Do planejamento inicial à definição de cada detalhe',
   'Atenção às normas técnicas e às exigências legais',
  ],
 },
 {
  id: 'estrutural',
  title: 'Projetos estruturais',
  description: 'Dimensionamento de fundações, pilares, vigas e lajes a partir do projeto arquitetônico.',
  detail: 'Projetos estruturais desenvolvidos com responsabilidade técnica e precisão para dar segurança, estabilidade e resistência à edificação.',
  points: [
   'Dimensionamento de fundações, pilares, vigas e lajes',
   'Integração com o projeto arquitetônico',
   'Foco em segurança e no consumo racional de materiais',
   'Respeito às normas técnicas e às exigências legais',
  ],
 },
 {
  id: 'obras',
  title: 'Obras e reformas',
  description: 'Administração, gestão, construções novas e reformas.',
  detail: 'A Define apresenta atuação em obras, administração e gestão, construções novas e reformas.',
  points: ['Administração e gestão de obras', 'Construções novas', 'Reformas'],
 },
 {
  id: 'laudos',
  title: 'Laudos e vistorias',
  description: 'Avaliações e inspeções técnicas para obras, imóveis, condomínios e comércios.',
  detail: 'Avaliações e inspeções para identificar irregularidades, patologias construtivas, condições estruturais e necessidades de adequação, apoiando a segurança e a conservação dos imóveis.',
  points: [
   'Laudos técnicos e vistorias em imóveis e edificações',
   'Identificação de irregularidades e patologias construtivas',
   'Avaliação das condições estruturais',
   'Orientação sobre as necessidades de adequação',
  ],
 },
];

export const projects = [
 {
  id: 'arquitetonico',
  title: 'Projeto arquitetônico',
  category: 'Arquitetônico',
  image: photos.residence,
  description: 'Do estudo preliminar ao projeto executivo, cada residência é desenvolvida considerando as necessidades e o estilo de vida da família, com estética, conforto, funcionalidade e aproveitamento inteligente dos espaços.',
 },
 {
  id: 'estrutural',
  title: 'Projeto estrutural',
  category: 'Estrutural',
  image: photos.construction,
  description: 'Dimensionamento de fundações, pilares, vigas e lajes a partir do projeto arquitetônico, com foco em segurança, estabilidade, resistência e consumo racional de materiais.',
 },
];

export const projectCategories = ['Todos', 'Arquitetônico', 'Estrutural'];

export function filterProjects(category: string) {
 return category === 'Todos' || !projectCategories.includes(category)
  ? projects
  : projects.filter(project => project.category === category);
}

export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} | Construtora Define` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Construtora Define` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
