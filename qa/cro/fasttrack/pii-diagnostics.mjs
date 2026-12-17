// Diagnóstico da guarda de PII SEM expor conteúdo: devolve categoria, caminho e contagem — nunca valores,
// identificadores, nomes ou hashes. Espelha as regras de `piiFindings` em lib.mjs; a guarda em si continua
// sendo `piiFindings`, que decide a falha. Aqui só se descreve ONDE e DE QUE TIPO foi o achado.
//
// Chaves e nomes de evento NÃO são ecoados em bruto: uma estrutura adulterada pode trazer o próprio valor
// sensível como NOME de chave ou de evento. Só passam os que estão na allowlist; o resto vira um rótulo
// redigido com a posição, que localiza sem revelar.
import {FAKE} from './lib.mjs';

const NEEDLES = [FAKE.name.toLowerCase(), FAKE.email.toLowerCase(), 'qa.fasttrack', FAKE.phoneDigits, '98765-4321'];
const KEY_BAD = /^(nome|name|email|e-mail|telefone|phone|tel|texto-livre|l_|p_id|lead_id|client_id)$/i;
// Chave reconhecida: minúsculas, dígitos, ponto, hífen e sublinhado, até 40 caracteres. Qualquer outra coisa
// (espaço, acento, arroba, tamanho fora do padrão) é tratada como suspeita e redigida.
const KEY_OK = /^[a-z0-9][a-z0-9._-]{0,39}$/;
const EVENTOS_CONHECIDOS = new Set(['mnt_lead_success', 'mnt_lead_unconfirmed', 'mnt_form_start',
  'mnt_form_submit_attempt', 'mnt_intent', 'mnt_section_click', 'mnt_catalog_filter', 'generate_lead',
  'mnt_consent_accept', 'mnt_consent_reject', 'mnt_consent_custom', 'page_view', 'gtag']);

export function safeKey(k, posicao) {
  const texto = String(k == null ? '' : k);
  if (KEY_OK.test(texto) && !KEY_BAD.test(texto)) return texto;
  if (KEY_BAD.test(texto)) return `<chave-proibida#${posicao}>`;
  return `<chave-redigida#${posicao}>`;
}

export function safeEventName(nome) {
  const texto = String(nome == null ? '' : nome);
  return EVENTOS_CONHECIDOS.has(texto) ? texto : '<evento-redigido>';
}

export function classifyFindings(objs, {leadIdNeedle = ''} = {}) {
  const categorias = Object.create(null);
  const caminhos = [];
  const anota = (categoria, caminho) => {
    categorias[categoria] = (categorias[categoria] || 0) + 1;
    if (caminhos.length < 40 && !caminhos.includes(`${categoria} @ ${caminho}`)) caminhos.push(`${categoria} @ ${caminho}`);
  };
  const walk = (v, caminho, chave) => {
    if (v && typeof v === 'object') {
      let posicao = 0;
      for (const [k, x] of Object.entries(v)) {
        posicao += 1;
        if (/^gtm\./.test(k)) continue;
        const rotulo = safeKey(k, posicao);
        // Uma chave fora do padrão é achado por si: a estrutura pode trazer o valor sensível como NOME.
        if (rotulo.startsWith('<chave-redigida#')) anota('chave-redigida', `${caminho}.${rotulo}`);
        if (KEY_BAD.test(String(k)) && chave !== 'gtag') anota('chave-proibida', `${caminho}.${rotulo}`);
        walk(x, `${caminho}.${rotulo}`, k);
      }
      return;
    }
    if (typeof v === 'number' || typeof v === 'boolean' || v === null) return;
    const s = String(v).toLowerCase();
    if (NEEDLES.some((n) => s.includes(n))) anota('pii-sintetica', caminho);
    if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(s) && !/^https?:/.test(s)) anota('parece-email', caminho);
    if (/(^|[?&#])(l_|p_id)=/i.test(s)) anota('id-de-provedor-em-url', caminho);
    if (/\d{10,}/.test(s.replace(/\D/g, '')) && /^[\d\s()+.-]{10,}$/.test(s)) anota('parece-telefone', caminho);
    if (leadIdNeedle && s.includes(String(leadIdNeedle).toLowerCase())) anota('id-de-lead', caminho);
  };
  objs.forEach((o, i) => walk(o, `evento[${i}]:${safeEventName(o && o.event)}`, o && o.event ? o.event : 'gtag'));
  return {categorias, caminhos, total: Object.values(categorias).reduce((a, b) => a + b, 0)};
}

// Resumo de uma linha para a mensagem de falha: só categorias e contagens.
export function summarizeFindings(resumo) {
  const partes = Object.entries(resumo.categorias).map(([c, n]) => `${c}=${n}`);
  return partes.length ? partes.join(', ') : 'sem categoria identificada';
}
