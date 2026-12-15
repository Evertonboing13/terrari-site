// Configurações gerais do site. Valores null aparecem como pendência
// (marcador tracejado) até a Terrari enviar o dado.

/** Prefixa caminhos internos com o base do site (ex.: /terrari-site no GitHub Pages, vazio em domínio próprio). */
export const u = (caminho: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return caminho.startsWith('/') ? `${base}${caminho}` : caminho;
};

export const SITE = {
  nome: 'Terrari Empreendimentos',
  url: new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href.replace(/\/$/, ''), // vem de astro.config.mjs
  descricao:
    'Empreendimentos modernos, espaços bem planejados e oportunidades para viver e investir.',
};

/** Link da área do corretor. Usado no header, home, listagem, página do empreendimento e footer. */
export const TABELA_PRO_URL: string | null = 'https://tabelapro.com.br/i/terrari-empreendimentos';

export const CONTATO = {
  whatsapp: '5547999640020' as string | null, // só dígitos com DDI
  telefone: '(47) 99964-0020' as string | null,
  email: 'terrariempreendimentos@gmail.com' as string | null,
  cnpj: '50.017.051/0001-02' as string | null,
  instagram: 'https://www.instagram.com/terrariempeendimentos/' as string | null,
};

export const NUMEROS = {
  anoFundacao: '2023' as string | null,
};

export const FASES = {
  'em-breve': 'Em breve',
  lancamento: 'Lançamento',
  'em-obras': 'Em obras',
  entregue: 'Entregue',
} as const;
export type Fase = keyof typeof FASES;

export function whatsappLink(mensagem?: string) {
  if (!CONTATO.whatsapp) return u('/#contato');
  const q = mensagem ? `?text=${encodeURIComponent(mensagem)}` : '';
  return `https://wa.me/${CONTATO.whatsapp}${q}`;
}
