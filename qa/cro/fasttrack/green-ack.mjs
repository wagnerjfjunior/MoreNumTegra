// Mock do ACK da Green (sintetico). Formato observado em HAR real (13/12/2026) nos Forms 46, 47 e 48:
// HTTP 200 + {"lead":{"id":<int>,"register_form":<form_id>,"status":"active","origin":"Cadastro formulario",
// "name","email","phone"(+E.164)},"query_params":"..."}. Nenhum dado real: eco do que o proprio teste enviou.
export function parseMultipart(raw) {
  const out = {};
  const re = /name="([^"]+)"\r?\n\r?\n([\s\S]*?)\r?\n--/g;
  let m;
  while ((m = re.exec(String(raw || '')))) out[m[1]] = m[2];
  return out;
}
export function ackBody(raw, over = {}) {
  const f = parseMultipart(raw);
  const lead = {
    id: 3030, register_form: Number(f.form_id), status: 'active', origin: 'Cadastro formulario',
    name: f.nome, email: f.email, phone: f.telefone, ...over
  };
  for (const k of Object.keys(lead)) if (lead[k] === undefined) delete lead[k];
  return JSON.stringify({lead, query_params: '?l_=3030&p_id=0'});
}
