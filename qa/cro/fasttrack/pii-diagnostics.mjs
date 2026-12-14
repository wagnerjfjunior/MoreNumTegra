// Diagnóstico da guarda de PII SEM expor conteúdo: devolve categoria, caminho e contagem — nunca valores,
// identificadores, nomes ou hashes. Espelha as regras de `piiFindings` em lib.mjs; a guarda em si continua
// sendo `piiFindings`, que decide a falha. Aqui só se descreve ONDE e DE QUE TIPO foi o achado.
import {FAKE} from './lib.mjs';

const NEEDLES = [FAKE.name.toLowerCase(), FAKE.email.toLowerCase(), 'qa.fasttrack', FAKE.phoneDigits, '98765-4321'];
const KEY_BAD = /^(nome|name|email|e-mail|telefone|phone|tel|texto-livre|l_|p_id|lead_id|client_id)$/i;

export function classifyFindings(objs, {leadIdNeedle = ''} = {}) {
  const categorias = Object.create(null);
  const caminhos = [];
  const anota = (categoria, caminho) => {
    categorias[categoria] = (categorias[categoria] || 0) + 1;
    if (caminhos.length < 40 && !caminhos.includes(`${categoria} @ ${caminho}`)) caminhos.push(`${categoria} @ ${caminho}`);
  };
  const walk = (v, caminho, chave) => {
    if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        if (/^gtm\./.test(k)) continue;
        if (KEY_BAD.test(k) && chave !== 'gtag') anota('chave-proibida', `${caminho}.${k}`);
        walk(x, `${caminho}.${k}`, k);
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
  objs.forEach((o, i) => walk(o, `evento[${i}]`, o && o.event ? o.event : 'gtag'));
  return {categorias, caminhos, total: Object.values(categorias).reduce((a, b) => a + b, 0)};
}

// Resumo de uma linha para a mensagem de falha: só categorias e contagens.
export function summarizeFindings(resumo) {
  const partes = Object.entries(resumo.categorias).map(([c, n]) => `${c}=${n}`);
  return partes.length ? partes.join(', ') : 'sem categoria identificada';
}
