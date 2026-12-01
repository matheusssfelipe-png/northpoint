// Dados centrais do site. Tudo que o cliente ainda precisa confirmar está marcado com TODO.

export const site = {
  name: 'Northpoint Global Holding',
  shortName: 'Northpoint',
  tagline: 'O norte para vender mais no Mercado Livre',
  description:
    'Consultoria e fulfillment para quem vende no Mercado Livre. Estratégia, gestão de conta, anúncios, Mercado Ads, armazenagem e envios em São Paulo, com atendimento online para todo o Brasil.',
  locale: 'pt_BR',
  city: 'São Paulo',
  region: 'SP',
  country: 'BR',

  /**
   * Enquanto for `false`, o site fica fora do Google (noindex). Isso evita indexar contatos
   * provisórios e o endereço temporário da Vercel.
   * TODO: mudar para `true` quando WhatsApp, e-mail, Instagram e domínio reais estiverem configurados.
   */
  launched: false,

  contact: {
    // WhatsApp: somente dígitos, com DDI 55 + DDD
    whatsapp: '5513955498767',
    whatsappLabel: '(13) 95549-8767',
    // TODO: e-mail profissional no domínio
    email: 'contato@northpointglobal.com.br',
    // TODO: link do Instagram (vazio = não aparece no site)
    instagram: '',
  },

  analytics: {
    // TODO: ID do Google Tag Manager (ex.: 'GTM-XXXXXXX'). Vazio = desativado.
    gtmId: '',
  },
};

/** Saudação que abre toda mensagem do WhatsApp, para o atendimento saber que o contato veio do site. */
export const WA_GREETING = 'Olá! Vim pelo site da Northpoint.';

/** Link do WhatsApp com mensagem pronta. O "Olá!" do texto é trocado pela saudação padrão do site. */
export const waLink = (message = 'Quero vender mais no Mercado Livre. Pode me ajudar?') => {
  const body = message.replace(/^Olá!\s*/i, '');
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(`${WA_GREETING} ${body}`)}`;
};

/** Normaliza o caminho gerado no build ('/index.html' → '/', '/pagina.html' → '/pagina'). */
export const cleanPath = (pathname: string) => pathname.replace(/(^|\/)index\.html$/, '/').replace(/\.html$/, '') || '/';

/** Links de âncora da home: relativos na própria home, absolutos nas demais páginas. */
export const homeAnchor = (pathname: string, hash: string) => (cleanPath(pathname) === '/' ? `#${hash}` : `/#${hash}`);

export const nav = [
  { label: 'Consultoria', href: '/consultoria-mercado-livre' },
  { label: 'Fulfillment', href: '/fulfillment-mercado-livre' },
  { label: 'Como funciona', hash: 'como-funciona' },
  { label: 'Diagnóstico', hash: 'diagnostico' },
  { label: 'Dúvidas', hash: 'duvidas' },
] as { label: string; href?: string; hash?: string }[];

export const navHref = (item: (typeof nav)[number], pathname: string) =>
  item.href ?? homeAnchor(pathname, item.hash!);
