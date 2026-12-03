export const SITE = 'https://mejoresbilleterasdigitales.com';
export const DOMINIO = 'mejoresbilleterasdigitales.com';
export const NOMBRE = 'Pasaporte de Billeteras';
export const FECHA = '01 DIC 2026'; // fecha de revisión que va en el sello de cada guía
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia | recomienda. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia' | 'recomienda', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=mejoresbilleterasdigitales.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/billeteras-digitales-mexico/', label: 'México' },
  { href: '/billeteras-digitales-colombia/', label: 'Colombia' },
  { href: '/billeteras-digitales-argentina/', label: 'Argentina' },
  { href: '/billeteras-digitales-chile/', label: 'Chile' },
];

export const PAGINAS = [
  { href: '/billeteras-digitales-colombia/', t: 'Billeteras digitales en Colombia', d: 'Cómo elegir la tuya, qué preguntar y dónde comprobarlo.', p: 'COLOMBIA' },
  { href: '/billeteras-digitales-argentina/', t: 'Billeteras digitales en Argentina', d: 'Antes de dejar tu saldo: las preguntas que importan.', p: 'ARGENTINA' },
  { href: '/billeteras-digitales-chile/', t: 'Billeteras digitales en Chile', d: 'Tarjetas virtuales, pagos sin contacto y compras en línea.', p: 'CHILE' },
  { href: '/billeteras-digitales-mexico/', t: 'Billeteras digitales en México', d: 'Para pagar, enviar a la familia y cargar efectivo.', p: 'MÉXICO' },
  { href: '/tarjetas-de-tienda-en-el-wallet/', t: 'Tarjetas de tienda en el Wallet', d: 'La última página del pasaporte: tus tarjetas de lealtad en el celular.', p: 'WALLET' },
];

export const orgLd = { '@type': 'Organization', '@id': `${SITE}/#org`, name: NOMBRE, url: `${SITE}/`, logo: `${SITE}/icon-512.png`, email: `hola@${DOMINIO}` };
export const websiteLd = { '@type': 'WebSite', '@id': `${SITE}/#web`, name: NOMBRE, url: `${SITE}/`, inLanguage: 'es', publisher: { '@id': `${SITE}/#org` } };
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});
export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});
export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo', name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
