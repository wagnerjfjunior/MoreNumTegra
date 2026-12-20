// 20/12/2026 — retirement of legacy in-form privacy notices (owner authorized).
// This is an exact, finite HTML delta; it never normalizes arbitrary HTML.
import assert from 'node:assert/strict';
const notes = new Map();
const register = (note, paths) => paths.forEach(path=>notes.set(path,note));
register("<p class=\"privacy\">Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial; não são enviados ao Google Analytics.</p>", [
  "src-greenn/blog/index.html",
  "src-greenn/investimentos/calculadora-rentabilidade-imovel/index.html",
  "src-greenn/investimentos/studios-e-salas-comerciais/index.html",
  "src-greenn/regioes/index.html",
]);
register("<p class=\"mnt-hub-privacy\">Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial; não são enviados ao Analytics.</p>", [
  "src-greenn/blog/mercado/index.html",
]);
register("<p class=\"mt-form-note\">Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial. Esses dados não são enviados ao Analytics.</p>", [
  "src-greenn/empreendimentos/ampere-brooklin/index.html",
  "src-greenn/empreendimentos/studios-berrini/index.html",
]);
register("<p class=\"privacy\">Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial. Esses dados não são enviados ao Analytics.</p>", [
  "src-greenn/empreendimentos/ayla-moema-studio-office/index.html",
  "src-greenn/empreendimentos/bem-moema-studios-offices/index.html",
  "src-greenn/empreendimentos/bem-moema/index.html",
  "src-greenn/empreendimentos/bueno-brandao-257/index.html",
  "src-greenn/empreendimentos/chateau-jardin/index.html",
  "src-greenn/empreendimentos/chez-vous-moema/index.html",
  "src-greenn/empreendimentos/garden-design/index.html",
  "src-greenn/empreendimentos/key-moema/index.html",
  "src-greenn/empreendimentos/ledge-brooklin/index.html",
  "src-greenn/empreendimentos/mozae-higienopolis/index.html",
  "src-greenn/empreendimentos/nova-vivere/index.html",
  "src-greenn/empreendimentos/ode-perdizes/index.html",
  "src-greenn/empreendimentos/soma-perdizes/index.html",
  "src-greenn/empreendimentos/teg-sacoma/index.html",
  "src-greenn/empreendimentos/universo-tatuape-orbita/index.html",
  "src-greenn/empreendimentos/viso-moema/index.html",
  "src-greenn/empreendimentos/ypy-alto-do-ipiranga/index.html",
  "src-greenn/empreendimentos/zahle-jardins/index.html",
]);
register("<small class=\"fine\">Nome, e-mail e telefone são enviados à Green Sales para atendimento. Não são enviados ao Analytics.</small>", [
  "src-greenn/empreendimentos/claris-casa-e-clube/index.html",
  "src-greenn/empreendimentos/claris-rosas/index.html",
  "src-greenn/empreendimentos/gaea-home-resort/index.html",
  "src-greenn/empreendimentos/gran-thai-leisure-residence/index.html",
  "src-greenn/empreendimentos/kronos-by-tegra/index.html",
  "src-greenn/empreendimentos/singular-private-residence/index.html",
]);
register("<p class=\"privacy\">Ao enviar, você autoriza contato sobre o Jerivás. Nome, e-mail e telefone são destinados ao atendimento comercial pela Green Sales e não são enviados ao Analytics.</p>", [
  "src-greenn/empreendimentos/jerivas-caminhos-da-lapa/index.html",
]);
register("<p class=\"privacy\">Ao enviar, você autoriza contato sobre este empreendimento. Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial e não são enviados ao Analytics.</p>", [
  "src-greenn/empreendimentos/reserva-caminhos-da-lapa/index.html",
]);
register("<p class=\"privacy\">Ao enviar, você autoriza contato sobre o RIIO by Piero Lissoni. Nome, e-mail e telefone são destinados ao atendimento comercial pela Green Sales e não são enviados ao Analytics.</p>", [
  "src-greenn/empreendimentos/riio-by-piero-lissoni/index.html",
]);
register("    <p class=\"privacy\">Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial. Esses dados não são enviados ao Analytics.</p>", [
  "src-greenn/empreendimentos/tiel-vila-nova-conceicao/index.html",
]);
register("<p class=\"privacy\">Nome, e-mail e telefone são enviados à Green Sales para atendimento comercial; não são enviados ao Analytics.</p>", [
  "src-greenn/regioes/alto-do-ipiranga/index.html",
  "src-greenn/regioes/brooklin/index.html",
  "src-greenn/regioes/chacara-klabin/index.html",
  "src-greenn/regioes/cidade-jardim/index.html",
  "src-greenn/regioes/higienopolis/index.html",
  "src-greenn/regioes/itaim-bibi/index.html",
  "src-greenn/regioes/jardins/index.html",
  "src-greenn/regioes/lapa/index.html",
  "src-greenn/regioes/moema/index.html",
  "src-greenn/regioes/perdizes/index.html",
  "src-greenn/regioes/sacoma/index.html",
  "src-greenn/regioes/tatuape/index.html",
  "src-greenn/regioes/vila-nova-conceicao/index.html",
]);
register("<small class=\"rio-privacy\">Nome, e-mail e telefone são enviados à Green Sales para atendimento. Em localhost, o formulário é apenas validado e não envia leads.</small>", [
  "src-greenn/rio-de-janeiro/index.html",
  "src-greenn/rio-de-janeiro/regioes/index.html",
  "src-greenn/rio-de-janeiro/regioes/oeste/barra-da-tijuca/index.html",
]);

export function applyFormPrivacyNoticeDelta(html,path){
 const note=notes.get(path);
 if(!note)return html;
 assert.equal(html.split(note).length,2,path+': exactly one approved legacy form notice');
 return html.replace(note,'');
}
export function hasFormPrivacyNoticeDelta(path){return notes.has(path);}
