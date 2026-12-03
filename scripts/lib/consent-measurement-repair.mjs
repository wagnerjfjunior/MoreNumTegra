// Exact, owner-authorized four-route Consent V3 repair. No wildcard normalization.
export function repairConsentMeasurementHtml(html,path){
 const once=(s,a,b)=>{if(s.split(a).length!==2)throw new Error(path+": expected exact singleton: "+a.slice(0,120));return s.replace(a,b)};
 if(/\/(?:aria-higienopolis|caminhos-da-lapa-elo-duo)\/index\.html$/.test(path)){
  const matches=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].filter(m=>m[1].includes('function emit(event,extra={})')&&m[1].includes('emit("mnt_page_view",{placement:"document"})'));
  if(matches.length!==1)throw new Error(path+": legacy adapter count "+matches.length);
  const old=matches[0][1], marker='document.querySelectorAll("img").forEach(img=>img.addEventListener("error"';
  if(old.split(marker).length!==2)throw new Error(path+": image fallback not unique");
  const interest=old.match(/document\.documentElement\.dataset\.moretegraInterest=project;/);
  if(!interest)throw new Error(path+": interest marker missing");
  const project=old.match(/const project=(["'])(.*?)\1;/);
  if(!project)throw new Error(path+": project literal missing");
  const next='\n  (()=>{const project='+JSON.stringify(project[2])+';document.documentElement.dataset.moretegraInterest=project;'+marker+old.split(marker)[1];
  return once(html,old,next);
 }
 if(/\/(?:dsg-itaim|capiitolo-piero-lissoni)\/index\.html$/.test(path)){
  html=once(html,'.then(html=>{','.then(async html=>{');
  const old='      doc.querySelectorAll(\'script[src^="/src-greenn/preview/"]\').forEach(node=>{const src=node.getAttribute("src").split("?")[0];node.src=src+(src.endsWith("/runtime-resf-phone-v1.js")?"?v=20261126-g01":"?v=20261125-v3");});';
  const next='      doc.querySelectorAll(\'script[src^="/src-greenn/preview/"]\').forEach(node=>{if(node===consentScript)return;const src=node.getAttribute("src").split("?")[0];node.src=src+(src.endsWith("/runtime-resf-phone-v1.js")?"?v=20261126-g01":"?v=20261125-v3");});';
  html=once(html,old,next);
  return once(html,'      document.open();document.write("<!doctype html>"+doc.documentElement.outerHTML);document.close();',`      // Keep the current Document and its listeners (including Tag Assistant).
      // Parsed scripts are inert: activate each executable script explicitly in source order.
      const pending=[];
      for(const original of doc.querySelectorAll("script")){
        const type=(original.getAttribute("type")||"").trim().toLowerCase();
        if(type && type!=="text/javascript" && type!=="application/javascript")continue;
        const marker=doc.createComment("mnt-script");
        original.replaceWith(marker);
        pending.push({original,marker});
      }
      for(const attr of doc.documentElement.attributes)document.documentElement.setAttribute(attr.name,attr.value);
      const head=document.adoptNode(doc.head),body=document.adoptNode(doc.body);
      document.documentElement.replaceChildren(head,body);
      for(const {original,marker} of pending){
        const script=document.createElement("script");
        for(const attr of original.attributes)script.setAttribute(attr.name,attr.value);
        if(original.hasAttribute("src")){
          script.async=false;
          await new Promise(resolve=>{
            script.onload=resolve;
            script.onerror=()=>{console.error("MNT editorial script failed",script.src);resolve();};
            marker.replaceWith(script);
          });
        }else{
          script.textContent=original.textContent;
          marker.replaceWith(script);
        }
      }`);
 }
 throw new Error("Unapproved repair path: "+path);
}
