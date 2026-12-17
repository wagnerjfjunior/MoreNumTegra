// Autoteste da guarda de PII e do seu diagnóstico. Dois objetivos: provar que a guarda continua pegando
// cada tipo de vazamento (nenhuma asserção foi afrouxada) e provar que o diagnóstico NÃO expõe valores,
// identificadores, nomes nem hashes. Não usa navegador.
import {piiFindings, FAKE, reporter} from './lib.mjs';
import {classifyFindings, summarizeFindings, safeKey, safeEventName} from './pii-diagnostics.mjs';
const R = reporter();

const SEGREDOS = [FAKE.name, FAKE.email, FAKE.phoneDigits, FAKE.phoneMasked, '98765-4321', '3030',
  'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2'];

const CASOS = [
  ['limpo', {event: 'mnt_lead_success', funnel_stage: 'lead', form_id: 46, route: '/'}, false, null],
  ['pii-sintetica', {event: 'x', campo: `olá ${FAKE.name} tudo bem`}, true, 'pii-sintetica'],
  ['parece-email', {event: 'x', campo: 'alguem@dominio.com.br'}, true, 'parece-email'],
  ['parece-telefone', {event: 'x', campo: '(11) 98765-4321'}, true, 'parece-telefone'],
  ['chave-proibida', {event: 'x', telefone: 'qualquer'}, true, 'chave-proibida'],
  ['id-de-provedor', {event: 'x', campo: 'https://ex.com/?l_=99&p_id=7'}, true, 'id-de-provedor-em-url'],
  ['hash-de-64', {event: 'x', campo: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2'}, null, null],
  ['id-de-lead', {event: 'x', campo: 'ref 3030 interno'}, null, 'id-de-lead'],
];

for (const [nome, obj, esperaGuarda, categoria] of CASOS) {
  const hits = piiFindings([obj]);
  const resumo = classifyFindings([obj], {leadIdNeedle: '3030'});
  if (esperaGuarda === true) R.must(`SELF.${nome}.guarda`, hits.length > 0, 'a guarda piiFindings continua pegando este vazamento');
  if (esperaGuarda === false) R.must(`SELF.${nome}.guarda`, hits.length === 0, 'objeto legítimo não dispara a guarda');
  if (categoria) R.must(`SELF.${nome}.categoria`, (resumo.categorias[categoria] || 0) > 0, `diagnóstico classifica como ${categoria} (got: ${summarizeFindings(resumo)})`);
  // O diagnóstico inteiro, serializado, não pode conter nenhum valor sensível.
  const serializado = JSON.stringify({categorias: resumo.categorias, caminhos: resumo.caminhos, msg: summarizeFindings(resumo)});
  const vazou = SEGREDOS.filter((v) => serializado.toLowerCase().includes(String(v).toLowerCase()));
  R.must(`SELF.${nome}.sem-valor`, vazou.length === 0, `diagnóstico sem valores, identificadores, nomes ou hashes (vazaram ${vazou.length} itens)`);
}

// A guarda nativa expõe needle na mensagem: é exatamente por isso que a mensagem de falha do funnel usa o
// resumo e nunca `piiFindings` cru. Este teste fixa esse contrato.
{
  const hits = piiFindings([{event: 'x', campo: FAKE.email}]);
  const cru = hits.join(' | ').toLowerCase();
  const resumo = summarizeFindings(classifyFindings([{event: 'x', campo: FAKE.email}], {leadIdNeedle: '3030'}));
  R.must('SELF.contrato.piiFindings-expoe', cru.includes('qa.fasttrack'), 'piiFindings realmente expõe o valor — por isso não vai para a mensagem');
  R.must('SELF.contrato.resumo-nao-expoe', !resumo.toLowerCase().includes('qa.fasttrack'), 'o resumo usado na mensagem de falha não expõe o valor');
}

// PII sintética como NOME de chave e como NOME de evento: a estrutura pode vir adulterada, e o
// diagnóstico não pode ecoar nem a chave nem o evento em bruto.
{
  const adulterado = [{event: `vazou_${FAKE.email}`, [`${FAKE.name}`]: 'x', [`campo_${FAKE.phoneDigits}`]: 'y'}];
  const resumo = classifyFindings(adulterado, {leadIdNeedle: '3030'});
  const serializado = JSON.stringify({c: resumo.categorias, p: resumo.caminhos, m: summarizeFindings(resumo)});
  const vazou = SEGREDOS.filter((v) => serializado.toLowerCase().includes(String(v).toLowerCase()));
  R.must('SELF.chave-adulterada.sem-valor', vazou.length === 0, `chave e evento com PII sintética não aparecem no diagnóstico (vazaram ${vazou.length})`);
  R.must('SELF.chave-adulterada.redige', resumo.caminhos.some((c) => c.includes('<chave-redigida#')), `caminho usa rótulo redigido com posição (got: ${resumo.caminhos.slice(0, 2).join(' ; ') || 'nenhum'})`);
  R.must('SELF.evento-adulterado.redige', safeEventName(`vazou_${FAKE.email}`) === '<evento-redigido>', 'nome de evento fora da allowlist é redigido');
  R.must('SELF.evento-conhecido.passa', safeEventName('mnt_lead_success') === 'mnt_lead_success', 'nome de evento conhecido continua legível');
  R.must('SELF.chave-conhecida.passa', safeKey('funnel_stage', 1) === 'funnel_stage', 'chave reconhecida continua legível');
  R.must('SELF.chave-proibida.rotulo', safeKey('telefone', 3) === '<chave-proibida#3>', 'chave proibida vira rótulo, nunca o conteúdo');
}

process.exit(R.summary() ? 0 : 1);
