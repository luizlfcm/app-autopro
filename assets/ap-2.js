/* Auto Pro 2.0 — presentation layer; existing commercial flows remain intact. */
(function(){
"use strict";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const access=k=>!!(S.access[k]||S.access.admin||(k==="leg"&&S.access.base));
const products=[
 {key:"base",view:"auto",name:"Fórmula Auto Pro",sub:"80 fórmulas automotivas profissionais",icon:"⚡",price:"37,00",db:AF,cat:AC,action:"auto-form",theme:"auto"},
 {key:"limp",view:"limpeza",name:"50 Fórmulas de Limpeza",sub:"Dobre seu catálogo. Venda amaciante, detergente, desinfetante e muito mais.",icon:"🌿",price:"9,90",db:LF,cat:LC,action:"limp-form",theme:"clean"},
 {key:"leg",view:"legal",name:"Guia de Legalização",sub:"Incluído no acesso ao curso principal. Também disponível separadamente.",icon:"⚖️",price:"13,90",theme:"legal"},
 {key:"form",view:"exclusiva",name:"Fórmula Exclusiva",sub:"Um Engenheiro Químico desenvolvendo sua fórmula. Exclusiva. Só sua.",icon:"⚗️",price:"19,90",theme:"exclusive"},
];
const catalogs=products.filter(p=>p.db);
const currentProduct=()=>products.find(p=>p.view===S.view||p.action===S.view||({auto:"auto-cat",limpeza:"limp-cat",})[p.view]===S.view);
const findFormula=id=>{for(const p of catalogs){const f=p.db.find(x=>x.id===id);if(f)return {p,f};}return null};
const canRead=(p,f)=>access(p.key)||(p.key==="base"&&S.preview&&PREVIEW_IDS.includes(f.id));
const profile=()=>String(localStorage.getItem("fap_email")||"").trim().toLowerCase();
const storeKey=k=>"ap2:"+profile()+":"+k;
function get(k,d){try{return profile()?JSON.parse(localStorage.getItem(storeKey(k))||"null")??d:d}catch{return d}}
function put(k,v){if(profile())try{localStorage.setItem(storeKey(k),JSON.stringify(v))}catch{}}
const btn=(label,action,attrs="",cls="ap-secondary")=>'<button type="button" class="'+cls+'" data-ap="'+action+'" '+attrs+'>'+esc(label)+'</button>';
const pageHead=(title,sub)=>'<div class="ap-page-head">'+btn("← Início","home")+'<h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div>';
const cards=(list)=>list.map(({p,f})=>'<button type="button" class="ap-result" data-ap="formula" data-id="'+esc(f.id)+'"><span class="ap-small">'+esc(p.name)+' · '+esc(f.catName||"")+'</span><strong>'+esc(f.title)+'</strong><span>'+esc(f.desc)+'</span><span class="ap-tag">'+(canRead(p,f)?(isFav(f.id)?"♥ Salva · ":"")+"Acessar fórmula":"🔒 Desbloquear conteúdo")+'</span></button>').join("");
function productCard(p){const unlocked=access(p.key),preview=p.key==="base"&&S.preview&&!unlocked;return '<article class="ap-product ap-'+p.theme+' '+(unlocked?"ap-owned":"ap-locked")+'"><div class="ap-product-top"><div class="ap-icon">'+p.icon+'</div><div><span class="ap-tag">'+(unlocked?"✓ ACESSO LIBERADO":preview?"PRÉVIA GRÁTIS":p.key==="leg"?"BÔNUS DO CURSO PRINCIPAL":"🔒 CONTEÚDO ADICIONAL")+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.sub)+'</p></div></div><button type="button" class="ap-primary '+(!unlocked&&!preview?"ap-buy":"")+'" data-action="'+(unlocked||preview?"go":"upsell")+'" data-v="'+p.view+'" data-key="'+p.key+'">'+(unlocked?(p.key==="form"?"Acompanhar e solicitar":"Acessar conteúdo"):preview?"Explorar prévia": "Desbloquear por R$ "+p.price)+'</button></article>'}
function tools(){return '<div class="ap-tools">'+[["📚","Glossário", "gloss"],["📍","Fornecedores","supp"],["🧮","Custo do lote","cost"],["📝","Caderno de produção","journal"],["🛒","Lista de compras","shopping"],["☀","Aparência","theme"],["🔎","Aumentar texto","reading"]].map(([i,n,v])=>'<button type="button" class="ap-tool" data-ap="'+v+'"><span>'+i+'</span><strong>'+n+'</strong></button>').join("")+BO.map(b=>'<a class="ap-tool" href="'+esc(b.url)+'" target="_blank" rel="noopener"><span>'+esc(b.icon)+'</span><strong>'+esc(b.name)+'</strong><small>'+esc(b.desc)+' ↗</small></a>').join("")+'</div>'}
function supportNotice(){try{if(localStorage.getItem("nn_ok_v1"))return ""}catch(e){}return '<div class="nn"><span>🔔</span><div class="nt"><b>Novo número de suporte:</b> <a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">(11) 95507-3898</a> (João Silva)</div><button type="button" class="nx" data-nn="x" aria-label="Fechar aviso">×</button></div>'}
function home(){
 const owned=products.filter(p=>access(p.key)||(p.key==="base"&&S.preview));const locked=products.filter(p=>!owned.includes(p));
 const recent=get("recent",[]).map(findFormula).filter(x=>x&&canRead(x.p,x.f)).slice(0,3);
 return '<section class="wb ap-welcome"><span class="ap-eyebrow">FÓRMULA AUTO PRO</span><h1>O que vamos produzir hoje?</h1><p>Seu guia de fabricação automotiva, consulta técnica e desenvolvimento do negócio.</p><div class="ap-welcome-actions">'+btn("Comece aqui","start","","ap-primary")+btn("Buscar fórmulas","search")+'</div></section>'+supportNotice()+
 '<div class="ap-section-title"><h2>Minha biblioteca</h2><span>'+owned.length+' produto(s)</span></div><div class="ap-library">'+(owned.map(productCard).join("")||'<p class="ap-note">Escolha seu conteúdo abaixo ou entre com seu e-mail da compra.</p>')+'</div>'+
 (locked.length?'<div class="ap-section-title"><h2>Amplie seu negócio</h2><span>Produtos opcionais</span></div><div class="ap-library">'+locked.map(productCard).join("")+'</div>':"")+
 (recent.length?'<div class="ap-section-title"><h2>Continue de onde parou</h2></div><div class="ap-list">'+cards(recent)+'</div>':"")+
 '<div class="ap-section-title"><h2>Ferramentas e bônus</h2></div>'+tools()+
 '<div class="ap-support-card"><h3>Precisa de ajuda?</h3><p>João Silva · Engenheiro Químico com mais de 10 anos de experiência em formulação.</p><a href="https://wa.me/'+WA+'" target="_blank" rel="noopener" class="ap-secondary">Falar com o suporte</a>'+btn("Instalar aplicativo","install")+ (S.preview?btn("Já comprei · entrar","login"):"")+'</div>';
}
function searchShell(){return pageHead("Buscar fórmulas","Encontre por nome, ingrediente, categoria ou aplicação.")+'<div class="ap-search"><label for="search-inp">O que você procura?</label><input id="search-inp" type="search" autocomplete="off" placeholder="Ex.: shampoo, pretinho, lauril"><label for="ap-scope">Pesquisar em</label><select id="ap-scope"><option value="owned">Meus produtos</option><option value="all">Todos os catálogos</option>'+catalogs.map(p=>'<option value="'+p.key+'">'+esc(p.name)+'</option>').join("")+'</select></div><div id="search-results" class="ap-list"></div>'}
function search(q){
 const el=$("search-results");if(!el)return;
 const tokens=norm(q).split(/\s+/).filter(Boolean),scope=$("ap-scope")?.value||"owned";
 const list=[];
 for(const p of catalogs){
 if(scope==="owned"&&!access(p.key)&&!(p.key==="base"&&S.preview))continue;if(scope!=="all"&&scope!=="owned"&&p.key!==scope)continue;
 for(const f of p.db){const allowed=canRead(p,f);const source=norm([f.title,f.desc,f.catName,...(f.uses||[]),...(allowed?(f.formula||[]).map(x=>x[0]):[])].join(" "));if(tokens.every(t=>source.includes(t)))list.push({p,f});}
 }
 const allowed=list.filter(x=>canRead(x.p,x.f)),locked=list.filter(x=>!canRead(x.p,x.f));const sorted=[...allowed,...locked];
 el.innerHTML=tokens.length?'<p class="ap-note">'+sorted.length+' resultado(s)'+(sorted.length>80?" · refine para ver outros":"")+'</p>'+(sorted.length?cards(sorted.slice(0,80)):'<div class="ap-empty">Nenhuma fórmula encontrada. Tente outra palavra ou categoria.</div>'):'<div class="ap-empty">Digite o nome de um produto ou ingrediente.</div>';
}
function bindSearch2(){const inp=$("search-inp");if(!inp)return;inp.value=S.searchQ||"";let timer;inp.addEventListener("input",()=>{S.searchQ=inp.value;clearTimeout(timer);timer=setTimeout(()=>search(inp.value),120)});$("ap-scope").addEventListener("change",()=>search(inp.value));search(inp.value)}
function saved(){const fs=catalogs.flatMap(p=>p.db.filter(f=>isFav(f.id)&&canRead(p,f)).map(f=>({p,f})));return pageHead("Minhas fórmulas salvas","Sua seleção de consulta rápida.")+'<div class="ap-list">'+(fs.length?cards(fs):'<div class="ap-empty">Ainda não há fórmulas salvas. Abra uma fórmula e toque em salvar.</div>'+btn("Explorar fórmulas","search"))+'</div>'}
function start(){return pageHead("Comece aqui","Organize sua primeira consulta antes de iniciar a fabricação.")+'<div class="ap-list">'+[
 ["1","Escolha uma fórmula do seu catálogo","Leia a composição, o modo de preparo e todos os cuidados antes de decidir produzir."],
 ["2","Organize insumos e equipamentos","Confira nomes, especificações e disponibilidade no glossário e nos fornecedores."],
 ["3","Planeje a fabricação com segurança","Confirme escala, condições, proteção e adequação com o responsável técnico. Não faça adaptações por conta própria."],
 ["4","Calcule e registre","Use suas cotações reais de materiais, anote os custos e resultados no caderno de produção."],
 ["5","Planeje a comercialização","Consulte o guia de legalização, quando adquirido, e confirme as exigências aplicáveis antes de vender."]
 ].map(x=>'<article class="ap-panel"><span class="ap-tag">ETAPA '+x[0]+'</span><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>').join("")+btn("Acessar meus produtos","home","","ap-primary")+'</div>'}
let costContext=null;
function lotMetrics(v,raw,pack,other,price){
 if(![v,raw,pack,other].every(Number.isFinite)||v<=0||[raw,pack,other].some(n=>n<0)||price!==null&&(!Number.isFinite(price)||price<0))return null;
 const total=raw+pack+other,per=total/v,sales=price===null?null:v*price,profit=sales===null?null:sales-total,margin=sales>0?profit/sales*100:null;
 if(![total,per,sales,profit,margin].every(n=>n===null||Number.isFinite(n)))return null;
 return {total,per,sales,profit,margin};
}
function cost(){
 const x=costContext&&findFormula(costContext),f=x&&canRead(x.p,x.f)?x.f:null;
 return pageHead("Custo do lote e margem","Informe seus valores reais. Nenhuma quantidade da fórmula é alterada.")+
 '<div class="ap-list">'+(f?'<article class="ap-panel"><strong>'+esc(f.title)+'</strong><p class="ap-note">Rendimento indicado na ficha: '+esc(scaleOriginalYield(f)||"conforme a ficha original")+'. Informe quanto foi produzido de fato.</p>'+btn("Voltar à fórmula","formula",'data-id="'+esc(f.id)+'"')+'</article>':"")+
 '<form id="ap-cost" class="ap-panel ap-form"><label>Quantidade produzida (volume, peso ou unidades)<input name="vol" type="number" min="0.000001" step="any" inputmode="decimal" required></label>'+
 '<label>Unidade<select name="unit"><option value="litro">Litros (L)</option><option value="kg">Quilos (kg)</option><option value="unidade">Unidades</option></select></label>'+
 '<label>Total de matérias-primas (R$)<input name="raw" type="number" min="0" step="any" inputmode="decimal" required></label>'+
 '<label>Embalagens (R$)<input name="pack" type="number" min="0" step="any" inputmode="decimal" value="0"></label>'+
 '<label>Outros custos do lote (R$)<input name="other" type="number" min="0" step="any" inputmode="decimal" value="0"></label>'+
 '<label>Preço de venda por litro, kg ou unidade (R$) — opcional<input name="price" type="number" min="0" step="any" inputmode="decimal" placeholder="Ex.: 5,00"></label>'+
 '<button class="ap-primary" type="submit">Calcular custo e margem</button><output id="ap-cost-out" aria-live="polite"></output><p class="ap-note">Margem estimada sobre a receita de venda, não sobre o custo. Inclua mão de obra, frete, taxas e demais despesas em outros custos, se aplicáveis.</p></form></div>';
}
function journal(){const records=get("journal",[]);return pageHead("Caderno de produção","Anotações privadas neste navegador. Não são laudos técnicos.")+'<div class="ap-list"><form id="ap-journal" class="ap-panel ap-form"><label>Produto ou lote<input name="name" maxlength="120" required></label><label>Observações<textarea name="note" rows="4" maxlength="2000" required></textarea></label><button class="ap-primary" type="submit">Salvar anotação</button><p class="ap-note">As anotações ficam neste aparelho e não são sincronizadas.</p></form>'+records.map((r,i)=>'<article class="ap-panel"><span class="ap-tag">'+esc(r.date)+'</span><h3>'+esc(r.name)+'</h3><p class="ap-pre">'+esc(r.note)+'</p>'+btn("Excluir","journal-delete",'data-index="'+i+'"')+'</article>').join("")+'</div>'}
function shopping(){const items=get("shopping",[]);return pageHead("Lista de compras","Organize os insumos; confirme especificações antes de adquirir.")+'<div class="ap-list"><form id="ap-shopping" class="ap-panel ap-form"><label>Adicionar item<input name="item" maxlength="200" required></label><button class="ap-primary">Adicionar</button></form>'+items.map((x,i)=>'<div class="ap-panel ap-shopping-row"><label><input type="checkbox" data-ap-check="shopping" data-index="'+i+'" '+(x.done?"checked":"")+'> '+esc(x.name)+'</label>'+btn("Remover","shopping-delete",'data-index="'+i+'"')+'</div>').join("")+'</div>'}
function toolPage(){return pageHead("Ferramentas e bônus","Tudo para consultar, organizar e administrar seu negócio.")+tools()}
const oldRender=render,oldForm=rForm,oldGo=go,oldLegal=rLegal,oldCap=rLegalCap,oldLocked=rLocked,oldSupp=rSupp;
rSupp=function(){return oldSupp().replace("</div></div></div>","</div></div></div>")+'<div class="ap-list"><p class="ap-note">Confirme disponibilidade, preços e especificações diretamente com os fornecedores.</p></div>'};rHome=home;rSearchShell=searchShell;bindSearch=bindSearch2;doSearch=search;rFavs=saved;
rForm=function(db,id,backView,backCat,parentView){
 const p=products.find(x=>x.view===parentView),f=db.find(x=>x.id===id);
 if(!p||!f)return home();
 if(!canRead(p,f)){if(p.key==="base"&&S.preview)return oldForm(db,id,backView,backCat,parentView);return oldLocked(p.icon,p.name,p.key==="base"?CHECKOUT_BASE:CHECKOUT_URLS[p.key],"R$ "+p.price,p.key)}
 const history=get("recent",[]);put("recent",[id,...history.filter(x=>x!==id)].slice(0,20));
 return oldForm(db,id,backView,backCat,parentView);
};
rLegalCap=function(){return oldCap()};
rLegal=function(){if(!access("leg"))return oldLegal();const complete=get("legal",[]);return oldLegal().replace('9 capítulos — venda do jeito certo',complete.length+' de '+LG.length+' capítulos concluídos')};
const stateFor=()=>({view:S.view,autoCat:S.autoCat,autoForm:S.autoForm,limpCat:S.limpCat,limpForm:S.limpForm,legCap:S.legCap});
go=function(view,extra={}){if(view!==S.view||Object.keys(extra).length){try{history.replaceState({ap:stateFor()},"");}catch{}}oldGo(view,extra);try{history.pushState({ap:stateFor()},"")}catch{}};
window.addEventListener("popstate",e=>{if(e.state?.ap){Object.assign(S,e.state.ap);render();updNav();window.scrollTo(0,0)}});
function openFormula(id){const x=findFormula(id);if(!x)return;const {p,f}=x;if(!canRead(p,f)&&(p.key!=="base"||!S.preview)){go(p.view);return}if(p.key==="base")go("auto-form",{autoCat:f.cat,autoForm:f.id});if(p.key==="limp")go("limp-form",{limpCat:f.cat,limpForm:f.id});}
/* Lote proporcional: display-only calculation on the original catalog.
   No catalog mutation, substitutions, concentration changes or extrapolation above the original batch. */
const scalePresets=[1,5,20,50,100];
const scaleRisk=/hipoclorito|agua sanitaria|agua oxigenada|lixivia|alvejante clorado|cloro liquido|cloro ativo|cloro granulado|dicloro|tricloro|fluoridrico|fluoreto|bifluoreto|sulfurico|muriatico|acido cloridrico|acido nitrico|acido fosforico|soda caustica|soda liquida|hidroxido de (?:sodio|potassio)|potassa caustica|peroxido|percarbonato|perborato|metanol|benzina|amonia|amoniaco|aguarras|acetona|querosene|gasolina|thinner|removedor.*piche|clorito|clorato/i;
const scaleBlocked=new Set(); // IDs are project-specific; never inherit FDL restrictions by ID.
const apScaleRisk=/\b(?:hcl|naoh|koh|h2o2|ddac|meg)\b|acido (?:sulfonico(?! neutralizado)|sulfamico|cloridrico|fosforico|glicolico|latico)|metassilicato|quaternario de amonio|benzalconio|monoetilenoglicol|agente oxidante|solvente (?:alifatico|glicolico|base)|etileno glicol|etilenoglicol|dipropilenoglicol|d[- ]limoneno|desengraxante pesado|limpa[- ]bau|radiador|superconcentrado/i;
// The official Auto Pro template says "Fórmula para 100 Litros"; do not infer this for
// contradictory or ambiguous fichas. Require an explicit final-yield indication in the source.
function scaleOriginalYield(f){
 if(!f)return null;
 if(typeof f.rend==="string"&&scaleBaseRe.test(f.rend.trim()))return f.rend.trim();
 const finish=(f.prep||[]).some(s=>/\b100\s*(?:l\b|litros?\b)/i.test(String(s))&&/complet|ajust|volume|rendimento/i.test(norm(s)));
 const finishRow=(f.formula||[]).some(([n,q])=>/\b100\s*l\b/i.test(String(q))&&/complet|ajust/i.test(norm(n+" "+q)));
 return finish||finishRow?"100 L":null;
}
const scaleNum=s=>Number(String(s).replace(",","."));
const scaleUnit=s=>{
 const u=norm(s);
 if(/^(ml|mililitros?)$/.test(u))return {type:"L",small:1};
 if(/^(l|litros?)$/.test(u))return {type:"L",small:1000};
 if(/^(g|gramas?)$/.test(u))return {type:"kg",small:1};
 if(/^(kg|quilos?|quilogramas?)$/.test(u))return {type:"kg",small:1000};
 return null;
};
const scaleFmt=(v,type)=>{
 const big=v>=1000, n=big?v/1000:v;
 return n.toLocaleString("pt-BR",{useGrouping:false,maximumFractionDigits:6})+" "+(type==="L"?(big?"L":"mL"):(big?"kg":"g"));
};
const scaleLabel=(v,type)=>v.toLocaleString("pt-BR",{useGrouping:false,maximumFractionDigits:6})+" "+type;
/* Preserve the original quantities and technical qualifiers. Only the numeric
   material amounts are scaled. All numeric bounds use the same factor. */
const scaleN='\\d+(?:[,.]\\d+)?';
const scaleU='mililitros?|quilogramas?|litros?|gramas?|quilos?|ml|kg|l|g';
const scaleRange=new RegExp('^('+scaleN+')\\s*(?:('+scaleU+')\\s*)?(a|até|[-–—])\\s*('+scaleN+')\\s*('+scaleU+')(?![a-z])','i');
const scaleSingle=new RegExp('^('+scaleN+')\\s*('+scaleU+')(?![a-z])','i');
const scaleBaseRe=/^(\d+(?:[,.]\d+)?)\s*(ml|l|kg|g)(?:\s+por lote)?$/i;
const scaleStepRe=()=>new RegExp('(?<![\\d.,])'+scaleN+'\\s*(?:'+scaleU+'\\s*)?(?:a|até|[-–—])\\s*'+scaleN+'\\s*(?:'+scaleU+')\\b|(?<![\\d.,])'+scaleN+'\\s*(?:'+scaleU+')\\b','gi');
const scaleAmbiguous=s=>/\d{1,3}\.\d{3}\b/.test(String(s));
function scaleAmount(str){
 if(scaleAmbiguous(str))return null;
 const m=scaleRange.exec(str);
 if(m){
  const a=scaleUnit(m[2]||m[5]),b=scaleUnit(m[5]),low=scaleNum(m[1])*a.small,high=scaleNum(m[4])*b.small;
  if(a.type!==b.type||!Number.isFinite(low)||!Number.isFinite(high)||low<0||high<=0||low>high)return null;
  return {type:a.type,qty:low,high,sep:m[3],length:m[0].length};
 }
 const s=scaleSingle.exec(str);if(!s)return null;
 const u=scaleUnit(s[2]),qty=scaleNum(s[1])*u.small;
 if(!Number.isFinite(qty)||qty<=0)return null;
 return {qty,high:qty,type:u.type,length:s[0].length};
}
function scaleAmountText(a,factor){
 if(!a.sep)return scaleFmt(a.qty*factor,a.type);
 // Keep both endpoints and the separator. Use the same unit when possible.
 const lo=scaleFmt(a.qty*factor,a.type),hi=scaleFmt(a.high*factor,a.type);
 const common=lo.split(' ').pop()===hi.split(' ').pop();
 const sep=/^[a-zá]+$/i.test(a.sep)?' '+a.sep+' ':a.sep;
 return (common?lo.slice(0,lo.lastIndexOf(' ')):lo)+sep+hi;
}
function scaleRow(name,source,base,bu){
 const str=String(source).trim(),n=norm(name);
 // q.s., pH, and sensory endpoints are targets, not fixed material amounts.
 if(/^q\.\s*s\.?(?:\s+mínimo|\s*\(\s*(?:ajuste de )?pH(?:\s*\d+(?:[,.]\d+)?(?:\s*(?:a|[-–])\s*\d+(?:[,.]\d+)?)?)?\s*\)|\s+(?:p\/|para)\s+completar)?$/i.test(str)
  ||/^(?:a gosto|algumas gotas)$/i.test(str)
  ||(/^(?:corante|fragrancia|essencia)\b/.test(n)&&/^(?:mínimo(?: ou sem| ou opcional)?|sem corante|não usar)$/i.test(str)))return {name,source,qs:true};
 const adjust=/^(quantidade suficiente para ajustar o pH,\s*faixa inicial de\s+)(.+)$/i.exec(str);
 if(adjust){
  const a=scaleAmount(adjust[2]);if(!a||!a.sep||a.length!==adjust[2].length)return null;
  return {...a,name,source,qual:adjust[1],adjust:true};
 }
 const comp=/^(q\.\s*s\.\s*p\.?\s*|completar\s+)(.+)$/i.exec(str);
 if(comp){
  const a=scaleAmount(comp[2]);if(!a||a.sep||a.type!==bu.type||Math.abs(a.qty-base*1000)>1e-6)return null;
  const tail=comp[2].slice(a.length).trim();
  let approx=null;
  if(tail){const m=/^\(\s*([~≈])\s*(.*?)\s*\)$/.exec(tail);if(!m)return null;approx=scaleAmount(m[2]);if(!approx||approx.length!==m[2].length||approx.sep||approx.type!==bu.type||approx.qty>a.qty)return null;approx.mark=m[1]}
  return {...a,name,source,qual:comp[1],final:true,approx};
 }
 let qual='';let body=str;
 const q=/^(até\s+|no máximo\s+|aproximadamente\s+|cerca de\s+|[~≈]\s*)/i.exec(body);
 if(q){qual=q[0];body=body.slice(q[0].length)}
 const a=scaleAmount(body);if(!a)return null;
 const tail=body.slice(a.length).trim();
 if(tail&&!/^(?:\([^)]*\)|,\s*conforme (?:ficha técnica|pH|ajuste de pH)|conforme (?:ficha técnica|pH|ajuste de pH))$/i.test(tail))return null;
 if(tail&&([...tail.matchAll(scaleStepRe())].length||/\d+\s*(?:colheres?|copos?|gotas?|x[ií]caras?|unidades?)\b/i.test(tail)))return null;
 const final=/complet|ajustar (?:o )?volume/.test(n)&&a.type===bu.type&&!a.sep&&Math.abs(a.qty-base*1000)<1e-6&&/até|complet/.test(norm(qual+' '+n));
 return {...a,name,source,qual,tail,final};
}
function scaleRowText(r,factor){
 if(r.qs)return String(r.source);
 return (r.qual||'')+scaleAmountText(r,factor)+(r.approx?' ('+r.approx.mark+scaleAmountText(r.approx,factor)+')':r.tail?(r.tail.startsWith(',')?'':' ')+r.tail:'');
}
function scalePlan(f){
 if(!f||scaleBlocked.has(f.id)||!Array.isArray(f.formula)||!Array.isArray(f.prep)||!f.prep.length)return null;
 const originalYield=scaleOriginalYield(f),baseMatch=scaleBaseRe.exec(String(originalYield||"").trim());
 if(!baseMatch||/\d{1,3}\.\d{3}\b/.test(String(originalYield))||scaleRisk.test(norm([f.title,...f.formula.map(x=>x[0]),...f.prep].join(" ")))||apScaleRisk.test(norm([f.title,...f.formula.map(x=>x[0]),...f.prep].join(" "))))return null;
 const bu=scaleUnit(baseMatch[2]),base=scaleNum(baseMatch[1])*bu.small/1000;
 if(!Number.isFinite(base)||base<=0||base>100)return null;
 const rows=[];
 for(const [name,source] of f.formula){
  const r=scaleRow(name,source,base,bu);if(!r)return null;
  rows.push(r);
 }
 if(!rows.some(r=>r.qty))return null;
 // The FDL calculator already treats an identified glycol solvent proportionally.
 // Limit the newly eligible Auto Pro cases to explicit, predominantly aqueous
 // batches; this is a conservative UI scope, not a claim of chemical safety.
 const knownSolvent=rows.filter(r=>/\bbutil\s*glicol\b/.test(norm(r.name)));
 if(knownSolvent.length&&(bu.type!=="L"||knownSolvent.some(r=>!r.qty||r.qs||r.type!=="L"||/\bou\b/.test(norm(r.name)))||knownSolvent.reduce((n,r)=>n+r.high,0)>base*100||!rows.some(r=>/^agua\b/.test(norm(r.name))&&r.type==="L"&&!r.final&&r.qty>=base*500)))return null;
 const alcohol=rows.filter(r=>/alcool (?:etilico|isopropilico)|etanol|isopropanol/.test(norm(r.name)));
 if(alcohol.length&&(bu.type!=="L"||alcohol.length!==1||alcohol.some(r=>!r.qty||r.type!=="L"||r.qty/base/1000>0.10||/ou |alta pureza/.test(norm(r.name)))||!rows.some(r=>/^agua\b/.test(norm(r.name)))))return null;
 // Reject inconsistent nominal totals rather than silently changing an original recipe.
 const sum=rows.filter(r=>r.type===bu.type&&!r.final&&!r.adjust&&!/^(?:até|no máximo)/i.test(r.qual||"")).reduce((n,r)=>n+r.qty,0);
 if(sum>base*1000*1.02)return null;
 const steps=[];
 for(const source of f.prep){
  const txt=String(source),n=norm(txt);
  if(/\b(?:meio|meia|um|uma|dois|duas|tres|quatro|cinco|dez|cem)\s+(?:litros?|mililitros?|gramas?|quilos?|kg|ml)\b|\d+\s*(?:colheres?|xicaras?|copos?|gotas?|baldes?)\b/i.test(n))return null;
  const matches=[...txt.matchAll(scaleStepRe())];
  let values=[];
  const packageOnly=/^\s*(?:envase|envasar|embale|embalar|acondicione|acondicionar|distribua)\b/.test(n)&&/\b(?:potes?|frascos?|embalagens?|garrafas?|bombonas?|galoes?)\b/.test(n)&&!/\b(?:adicione|acrescente|misture|complete|dissolva)\b/.test(n);
  if(!packageOnly&&matches.length){
   if(/\d+\s*(?:ml|kg|l|g|litros?|mililitros?|gramas?|quilos?|quilogramas?)\s*\/|\d+\s*:\s*\d+|\d{1,3}\.\d{3}\b|\d+\s+em\s+\d+\s*(?:ml|kg|l|g)\b/.test(n))return null;
   const additive=/\b(?:adicione|adicionar|acrescente|acrescentar|coloque|colocar|misture|misturar|reserve|reservar|dissolva|dissolver|complete|completar|incorpore|incorporar|despeje|despejar|use|utilize|meça|meca|medir|prepare|preparar|ajuste|ajustar|dilua|diluida|diluido|diluir|aqueça|aqueca|aquecer|ferva|ferv(er|a)|junte|juntar|hidrate|hidratar|ral(e|ar)|pingue|pique|disperse|dispersar|pre-disperse|pré-disperse|cubra|infusao|completam|totalizando)\b/.test(n);
   for(const m of matches){
    const a=scaleAmount(m[0]);if(!a||a.length!==m[0].length)return null;
    // Container/packaging capacity is not an ingredient dose.
    const left=norm(txt.slice(Math.max(0,m.index-65),m.index)),right=norm(txt.slice(m.index+m[0].length,m.index+m[0].length+60));
    const segment=norm(txt.slice(0,m.index).split(/[.!?;](?=\s|$)/).pop());
    const packagingSegment=/\b(?:envase|envasar|embale|embalar|acondicione|acondicionar|distribua)\b/.test(segment)&&!/\b(?:adicione|acrescente|misture|dissolva|complete|dilua)\b/.test(segment);
    const container=/(?:pote|gal[aã]o|garraf[aã]o|balde|tambor|frasco|garrafa|bombona|refil|embalagem|recipiente)(?:s|oes)?\s+(?:de|com capacidade de|para)\s*$/.test(left);
    if(container||packagingSegment||(/\b(?:envase|embale|acondicione|rotule)\b/.test(left)&&/^(?:[,.;)]|ou\s|e\s|cada\b|previamente\b)/.test(right)))continue;
    if(!additive)return null;
    const exact=rows.some(r=>!r.qs&&r.type===a.type&&Math.abs(r.qty-a.qty)<1e-6&&Math.abs(r.high-a.high)<1e-6);
    const finalQty=a.type===bu.type&&!a.sep&&Math.abs(a.qty-base*1000)<1e-6&&/complet|volume|rendimento/.test(n);
    const waterContext=/^(?:d[aeo]\s+|de\s+)?(?:essa\s+|dessa\s+)?agua\b/.test(right)||/\bagua(?:\s+(?:morna|fria|filtrada|deionizada|restante|destilada|do tanque|da formula))*\s*\(?\s*$/.test(left);
    const water=waterContext&&rows.some(r=>r.type===a.type&&/^agua\b/.test(norm(r.name))&&r.high>=a.high&&!r.final);
    // Explicit partial additions of a named ingredient, not a substitution.
    const partial=rows.some(r=>{
     if(r.qs||r.final||r.type!==a.type||r.high<a.high)return false;
     const nm=norm(r.name).replace(/\s*\([^)]*\)\s*/g,' ').replace(/\b\d+(?:[,.]\d+)?\s*%/g,'').trim();
     if(nm.length<4)return false;
     const words=nm.split(/\s+/).slice(0,2).join(' ');
     return left.endsWith(nm+' (')||left.endsWith(nm)||right.startsWith('de '+nm)||right.startsWith('do '+nm)||right.startsWith('da '+nm)||(words.length>=6&&(right.startsWith('de '+words)||left.endsWith(words+' (')));
    });
    if(!exact&&!finalQty&&!water&&!partial)return null;
    values.push({...a,index:m.index,length:m[0].length});
   }
  }
  steps.push({source:txt,values});
 }
 return {base,type:bu.type,rows,steps,originalYield,solvent:knownSolvent.length>0,flammable:/alcool (?:etilico|isopropilico)|etanol|isopropanol/.test(norm(f.formula.map(x=>x[0]).join(" ")))};
}
function scaledBatch(plan,target){
 if(!plan||!Number.isFinite(target)||target<=0||target>plan.base)return null;
 const isOriginal=Math.abs(target-plan.base)<1e-9;
 if(isOriginal)return {rows:plan.rows.map(r=>String(r.source)),steps:plan.steps.map(s=>s.source),original:true};
 const factor=target/plan.base;
 const quantities=[...plan.rows.filter(r=>!r.qs).flatMap(r=>[r.qty,r.high,...(r.approx?[r.approx.qty]:[])]),...plan.steps.flatMap(s=>s.values.flatMap(x=>[x.qty,x.high]))].filter(q=>q>0);
 if(quantities.some(q=>q*factor<0.01))return null;
 const rows=plan.rows.map(r=>scaleRowText(r,factor));
 const steps=plan.steps.map(s=>{
  let out=s.source;
  for(const x of [...s.values].reverse())out=out.slice(0,x.index)+scaleAmountText(x,factor)+out.slice(x.index+x.length);
  return out;
 });
 return {rows,steps,original:false};
}
function addScalePanel(root,f){
 const section=root.querySelector("#ap-ingredients"),prep=root.querySelector("#ap-prep");
 if(!section||!prep)return;
 const plan=scalePlan(f);
 const panel=document.createElement("div");panel.className="ap-scale-panel";panel.setAttribute("aria-label","Redimensionar fórmula");
 section.prepend(panel);
 const originalNote=[...section.querySelectorAll(":scope > .ap-note")].find(el=>el.textContent.startsWith("Quantidades conforme material original"));
 if(!plan){
  if(originalNote)originalNote.remove();
  panel.innerHTML='<strong>Rendimento original: '+esc(scaleOriginalYield(f)||"conforme ficha")+'</strong><p class="ap-note">Para ajustar esta fórmula a outro volume ou peso e preparar uma amostra, fale comigo. O preparo original foi mantido.</p>';
  return;
 }
 const cells=[...section.querySelectorAll(".ft tbody tr td:last-child")],steps=[...prep.querySelectorAll(".ps .ptx")],checks=[...prep.querySelectorAll(".ps input[data-ap-check=step]")],reset=prep.querySelector('[data-ap="reset-steps"]'),heading=section.querySelector(".bt");
 if(cells.length!==plan.rows.length||steps.length!==plan.steps.length){panel.remove();return}
 if(originalNote)originalNote.remove();
 let target=plan.base;
 heading.textContent="Fórmula · rendimento: "+plan.originalYield;
 panel.innerHTML='<strong>Quanto você quer produzir?</strong><p class="ap-note">Receita original: '+esc(plan.originalYield)+'. Selecione o tamanho do lote.</p>'+
 '<div class="ap-scale-presets">'+scalePresets.map(v=>'<button type="button" data-scale-value="'+v+'" aria-pressed="'+(v===plan.base)+'" '+(v>plan.base?'disabled aria-disabled="true"':'')+'>'+v+' '+plan.type+'</button>').join("")+'</div>'+
 '<div class="ap-scale-custom"><label for="ap-scale-custom">Quantidade personalizada ('+plan.type+')</label><div><input id="ap-scale-custom" type="text" inputmode="decimal" pattern="[0-9]+([,.][0-9]+)?" value="'+plan.base.toLocaleString("pt-BR",{useGrouping:false,maximumFractionDigits:6})+'"><button type="button" data-scale-custom>Calcular</button></div></div>'+
 '<button type="button" class="ap-scale-reset" data-scale-original>Restaurar quantidade original</button>'+
 '<p class="ap-scale-status" role="status" aria-live="polite">Exibindo a receita original.</p>'+
 '<p class="ap-note">'+(plan.type==="L"&&plan.base>=5?"Comece com uma pequena amostra de 1 a 5 L.":"Comece com uma pequena amostra adequada ao produto.")+' Observe a estabilidade e a qualidade antes de produzir em escala. Use instrumentos adequados às quantidades. Dúvidas ou ajustes: fale comigo.</p>'+(plan.rows.some(r=>r.sep||r.qs||r.qual)?'<p class="ap-note">As faixas e limites são proporcionais ao lote. q.s. (quantidade suficiente), pH, cor e outros critérios de ajuste continuam conforme a ficha.</p>':'')+
 (plan.solvent?'<p class="ap-note">Mantenha os cuidados da ficha e as orientações de segurança do fornecedor do insumo. A calculadora altera somente as quantidades proporcionais.</p>':"")+(plan.flammable?'<p class="ap-note">Respeite os cuidados dos insumos inflamáveis, mantenha distância de fontes de ignição e siga a ficha de segurança do insumo.</p>':"");
 const custom=panel.querySelector("#ap-scale-custom"),status=panel.querySelector(".ap-scale-status");
 function apply(v){
  const batch=scaledBatch(plan,v);
  if(!batch){
   status.textContent="Escolha uma quantidade válida até "+scaleLabel(plan.base,plan.type)+". Se a dosagem ficar pequena demais, consulte-me. A tabela continua em "+scaleLabel(target,plan.type)+".";
   return;
  }
  target=v;custom.value=v.toLocaleString("pt-BR",{useGrouping:false,maximumFractionDigits:6});
  panel.querySelectorAll("[data-scale-value]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.scaleValue)===v)));
  cells.forEach((cell,i)=>{cell.textContent=batch.rows[i]});
  steps.forEach((el,i)=>{el.textContent=batch.steps[i]});
  heading.textContent=batch.original?"Fórmula · rendimento: "+plan.originalYield:"Fórmula · rendimento calculado: "+scaleLabel(v,plan.type);
  const key=batch.original?"":String(v)+":"+plan.type;
  const marked=get("steps:"+f.id+(key?":batch:"+key:""),[]);
  checks.forEach((cb,i)=>{cb.dataset.batch=key;cb.checked=marked.includes(i)});
  if(reset)reset.dataset.batch=key;
  status.textContent=batch.original?"Exibindo a receita original.":"Quantidades de ingredientes e preparo proporcionais a "+scaleLabel(v,plan.type)+". As orientações originais de pH, tempo, diluição de uso e temperatura não são recalculadas.";
 }
 panel.querySelectorAll("[data-scale-value]").forEach(b=>b.addEventListener("click",()=>apply(Number(b.dataset.scaleValue))));
 const customQty=()=>/^\d+(?:[,.]\d+)?$/.test(custom.value.trim())?scaleNum(custom.value.trim()):NaN;
 panel.querySelector("[data-scale-custom]").addEventListener("click",()=>apply(customQty()));
 custom.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();apply(customQty())}});
 panel.querySelector("[data-scale-original]").addEventListener("click",()=>apply(plan.base));
}

/* Plain-language purchasing labels. These identify ingredients, not interchangeable materials.
   The original recipe name, grade, dose, preparation and scale algorithm remain intact. */
function ingredientLegend(name,productKey){
 const n=norm(name).replace(/^(?:lubrificante:\s*)/,"");
 const direct=(text)=>({text,generic:false});
 const confirm=(text)=>({text,generic:true});
 const sameGrade="; respeite a concentração indicada na ficha.";
 const pct=n.match(/(\d+(?:[,.]\d+)?)\s*%/),grade=pct?" "+pct[1]+"%":"";
 if(/alfa[- ]olefina sulfonato|\baos\b/.test(n))return direct("AOS (alfa-olefina sulfonato de sódio)"+grade);
 if(/alquilbenzeno sulfonato|acido sulfonico neutralizado|\blas\b.*neutralizado/.test(n))return direct("LAS (ácido sulfônico já neutralizado)"+grade);
 if(/tensoativo anionico em po/.test(n))return confirm("LAS sódico 80% ou SLS em agulhas, somente a opção indicada na ficha");
 if(/alcool graxo etoxilado\s*7\s*eo|\bae[- ]7\b/.test(n))return direct("AE-7 (álcool graxo etoxilado 7 EO)"+grade);
 if(/benzisotiazolinona|\bbit\s*20\b/.test(n))return direct("BIT 20 (benzisotiazolinona)"+grade);
 if(/\bddac\b/.test(n))return direct("DDAC"+grade+" (quaternário de amônio da ficha)");
 if(/quaternario de amonio.*benzalconio/.test(n))return direct("Cloreto de benzalcônio"+grade);
 if(/edta tetrassodico/.test(n))return direct("EDTA tetrassódico"+grade);
 if(/eter monometilico de dipropilenoglicol|dowanol dpm/.test(n))return direct("DPM (éter monometílico de dipropilenoglicol)"+grade);
 if(/monoetilenoglicol|\bmeg\b/.test(n))return direct("MEG (monoetilenoglicol)"+grade);
 if(/propilenoglicol/.test(n)&&!/dipropilenoglicol/.test(n))return direct("Propilenoglicol (MPG)"+grade);
 if(/soda liquida|\bnaoh\b/.test(n))return direct("Hidróxido de sódio (soda cáustica), solução líquida"+grade+(grade?"":" (teor a confirmar)"));
 if(/acido cloridrico|\bhcl\b/.test(n))return direct("HCl (ácido clorídrico), na concentração da ficha");
 if(/butil\s*glicol/.test(n))return direct("Butilglicol (butil glicol)");
 if(/emulsao (?:de )?cera (?:de )?carnauba/.test(n))return direct("Cera de carnaúba em emulsão"+grade);
 if(/silicone emulsionado|emulsao de silicone/.test(n))return confirm("Emulsão de silicone"+grade+" (grau da ficha)");
 if(/oxido de lauramina|ammonyx lo/.test(n))return direct("Óxido de lauramina"+grade+" (Ammonyx LO, conforme ficha)");
 if(/cloreto de sodio/.test(n))return direct("Sal (cloreto de sódio)");
 if(/cocoamidopropil|betaina/.test(n))return direct("Betaína de coco (CAPB)"+grade+(/baixo teor de cloretos/.test(n)?" · baixo teor de cloretos":""));
 if(/hidrotropo/.test(n)&&!/xileno/.test(n))return confirm("Ex.: XSS/SXS (tipo de hidrotropo a confirmar)");
 if(/hidrotropo|xileno\s*sulfonato|xilenosulfonato/.test(n)){
  return direct("Xilenossulfonato de sódio (XSS ou SXS)"+(/40\s*%/.test(n)?" 40%":"; confirme o teor ativo indicado")+".");
 }
 if(/\bni\s*[-–]?\s*9\b/.test(n))return direct("NI-9, tensoativo não iônico; confirme a identificação e o teor ativo.");
 if(/alcool graxo etoxilado\s*9\s*eo/.test(n))return direct("Álcool graxo etoxilado 9 EO (9 mols de óxido de etileno); confira o teor ativo.");
 if(/tensoativo (?:nao ionico|de baixa espuma|vegetal)|alcool graxo etoxilado/.test(n)&&!/glucosideo|poliglicosideo/.test(n)){
  if(/baixa espuma|baixo residuo/.test(n))return confirm("Tensoativo não iônico de baixa espuma ou baixo resíduo, conforme a ficha; confirme o grau comigo.");
  if(/suave|premium/.test(n))return confirm("Tensoativo não iônico para a aplicação indicada; confirme qual tipo e teor ativo comigo.");
  return confirm("Tensoativo não iônico para saneantes (ex.: álcool graxo etoxilado); confirme o tipo, EO e teor ativo comigo.");
 }
 if(/lauril (?:eter sulfato|sulfato de sodio)|\bless\b|\bsls\b/.test(n)){
  if(/\bless\b|eter sulfato/.test(n)){
   const pct=n.match(/(\d+(?:[,.]\d+)?)\s*%/);
   return direct("Lauril éter sulfato de sódio (LESS ou SLES)"+(pct?" "+pct[1]+"%":"")+"; confira o teor ativo.");
  }
  const pct=n.match(/(\d+(?:[,.]\d+)?)\s*%/);
  return direct("Lauril sulfato de sódio (LSS ou SLS)"+(pct?" "+pct[1]+"%":"")+"; não confundir com LESS.");
 }
 if(/tensoativo em po|\blas\b|sulfonato/.test(n)&&!/sulfonico/.test(n))return confirm("LAS/sulfonato em pó, conforme a ficha; confirme o teor ativo e a forma de fornecimento.");
 if(/acido sulfonico|\blabsa\b/.test(n))return direct("Ácido sulfônico (LABSA)"+(/90\s*%/.test(n)?" 90%":"")+"; não é o LAS já neutralizado.");
 if(/cocoamidopropil|betaina|tensoativo anfotero/.test(n))return direct("Cocoamidopropil betaína (CAPB ou betaína de coco)"+(/35\s*%/.test(n)?" 35%":"; confirme o teor ativo")+".");
 if(/amida\s*60/.test(n))return direct("Amida 60 (amida de coco), conforme o grau e teor da ficha.");
 if(/coco\s*amida\s*dea|cocamida\s*dea/.test(n))return direct("Cocamida DEA (amida de coco); confira a especificação e o teor ativo.");
 if(/coco\s*amida|cocamida/.test(n))return confirm("Amida de coco para detergentes; confirme o tipo e teor ativo (ex.: Amida 60 se for a especificada).");
 if(/alquil poliglicosideo|lauril\/decil glucosideo|lauril glucosideo|decil glucosideo/.test(n)){
  if(/decil glucosideo/.test(n)&&!/lauril/.test(n))return direct("Decil glucosídeo (Decyl Glucoside), tensoativo não iônico de origem vegetal; confira o teor.");
  if(/lauril glucosideo/.test(n)&&!/decil/.test(n))return direct("Lauril glucosídeo (Lauryl Glucoside); confira o teor.");
  return confirm("Alquil poliglicosídeo (APG); confirme o tipo de glucosídeo e teor especificados.");
 }
 if(/polissorbato\s*20|tween\s*20/.test(n))return direct("Polissorbato 20 (Tween 20); não confundir com Polissorbato 80.");
 if(/polissorbato\s*80|tween\s*80/.test(n))return direct("Polissorbato 80 (Tween 80); não confundir com Polissorbato 20.");
 if(/peg\s*[-–]?\s*40/.test(n))return direct("PEG-40 óleo de rícino hidrogenado (PEG-40 Hydrogenated Castor Oil), solubilizante.");
 if(/oxido de amina|dimetilamina oxido/.test(n))return direct("Óxido de amina, lauril dimetilamina óxido"+(/30\s*%/.test(n)?" 30%":"; confirme o teor ativo")+".");
 if(/esterquat/.test(n))return direct("Esterquat (base quaternária para amaciantes)"+(/85\s*%/.test(n)?" 85%":"; confira o teor ativo")+".");
 if(/quaternario de amonio/.test(n))return confirm("Quaternário de amônio"+(/50\s*%/.test(n)?" 50%":"")+"; confirme comigo o ativo específico e a concentração. Não escolha qualquer quaternário.");
 if(/conservante/.test(n))return confirm("Conservante próprio para "+(productKey==="perf"?"perfumaria de ambientes":"saneantes")+"; confirme comigo o ativo, teor e compatibilidade antes de comprar.");
 if(/estabilizante de peroxido/.test(n))return confirm("Estabilizante específico para peróxido; confirme o tipo formulado comigo.");
 if(/estabilizante de ph/.test(n))return confirm("Ajustador/estabilizante de pH; confirme o produto exato comigo.");
 if(/edta dissodico/.test(n))return direct("EDTA dissódico (sal dissódico do EDTA), sequestrante.");
 if(/\bedta\b/.test(n))return confirm("EDTA, sequestrante; confirme se a ficha requer o sal dissódico ou outra forma.");
 if(/\bhec\b|hidroxietilcelulose/.test(n))return direct("Hidroxietilcelulose (HEC), espessante não iônico; confirme o grau de viscosidade.");
 if(/\bcmc\b|carboximetilcelulose/.test(n))return direct("Carboximetilcelulose (CMC), espessante; confirme o grau de viscosidade.");
 if(/goma xantana/.test(n))return direct("Goma xantana em pó, grau indicado para a aplicação.");
 if(/perolizante|glicol diestearato|glicol distearato|\begds\b|glicol estearato/.test(n)){
  if(/diestearato|distearato|\begds\b/.test(n))return direct("Etilenoglicol diestearato (EGDS), perolizante de detergentes.");
  if(/glicol estearato/.test(n))return direct("Glicol estearato, perolizante; confirme se é mono ou diestearato.");
  return confirm("Perolizante para saneantes; confirme o tipo e a apresentação comigo (líquido ou concentrado).");
 }
 if(/soda caustica|hidroxido de sodio/.test(n))return direct("Hidróxido de sódio (soda cáustica, NaOH), "+(/50\s*%/.test(n)?"solução líquida 50%":/escamas/.test(n)?"em escamas":"na forma indicada")+"; não trocar concentração.");
 if(/hidroxido de potassio|potassa/.test(n))return direct("Hidróxido de potássio (potassa cáustica, KOH), na apresentação indicada.");
 if(/bicarbonato de sodio ou carbonato de calcio/.test(n))return confirm("Bicarbonato de sódio ou carbonato de cálcio: são insumos diferentes; siga a opção definida na ficha e confirme comigo.");
 if(/bicarbonato de sodio/.test(n))return direct("Bicarbonato de sódio (NaHCO₃), em pó.");
 if(/soda barrilha|barrilha|carbonato de sodio/.test(n))return direct("Carbonato de sódio (barrilha"+(/leve/.test(n)?" leve":"")+"), não é soda cáustica.");
 if(/carbonato de calcio/.test(n))return direct("Carbonato de cálcio em pó, grau abrasivo conforme a ficha.");
 if(/metassilicato de sodio/.test(n))return direct("Metassilicato de sódio; confira se é anidro ou hidratado, conforme especificação.");
 if(/silicato de sodio/.test(n))return direct("Silicato de sódio; confirme a apresentação e o módulo/concentração.");
 if(/sulfato de sodio/.test(n))return direct("Sulfato de sódio, grau para detergentes em pó.");
 if(/cloreto de calcio/.test(n))return direct("Cloreto de cálcio"+(/10\s*%/.test(n)?" em solução 10%":"")+"; não confundir com sal comum.");
 if(/cloreto de sodio/.test(n))return direct("Cloreto de sódio (sal), grau para formulação; confira a apresentação.");
 if(/sal grosso|sal fino/.test(n))return direct("Sal de cozinha"+(/grosso/.test(n)?" grosso":" fino")+", conforme a ficha.");
 if(/percarbonato de sodio/.test(n))return direct("Percarbonato de sódio em pó; não confundir com água oxigenada líquida.");
 if(/peroxido de hidrogenio|agua oxigenada/.test(n))return direct("Peróxido de hidrogênio (água oxigenada), exatamente na concentração ou nos volumes da ficha; não confundir % com volumes.");
 if(/hipoclorito de sodio/.test(n))return direct("Hipoclorito de sódio, conferindo o teor de cloro ativo especificado; não substituir por água sanitária comum.");
 if(/agua sanitaria/.test(n))return direct("Água sanitária na apresentação indicada; conferir o cloro ativo no rótulo. Não misturar com outros saneantes.");
 if(/acido citrico/.test(n))return direct("Ácido cítrico"+(/em po/.test(n)?" em pó":"; confirme o grau e apresentação")+".");
 if(/acido fosforico/.test(n))return direct("Ácido fosfórico"+(/85\s*%/.test(n)?" 85%":"")+sameGrade);
 if(/acido latico/.test(n))return direct("Ácido lático"+sameGrade);
 if(/acido sulfamico/.test(n))return direct("Ácido sulfâmico em pó, grau conforme a ficha.");
 if(/acido tioglicolico/.test(n))return confirm("Ácido tioglicólico; confirme o ativo e sua concentração comigo. Não comprar removedor automotivo pronto como equivalente.");
 if(/monoetanolamina|\bmea\b/.test(n))return direct("Monoetanolamina (MEA); confira a pureza indicada.");
 if(/alcool isopropilico/.test(n))return direct("Álcool isopropílico (IPA ou isopropanol); confirme a graduação.");
 if(/alcool de cereais ou agua/.test(n))return confirm("Álcool de cereais ou água, conforme a opção da ficha; não são equivalentes para qualquer processo.");
 if(/alcool de cereais/.test(n))return direct("Álcool de cereais"+(/ou etilico/.test(n)?" ou álcool etílico, conforme a opção da ficha":" para a aplicação indicada")+", com a graduação escrita na ficha.");
 if(/alcool etilico|alcool\s*\d/.test(n))return direct("Álcool etílico (etanol); compre na graduação indicada e conforme a aplicação da ficha.");
 if(/butilglicol|butoxietanol/.test(n))return direct("Butilglicol (2-butoxietanol / éter monobutílico de etilenoglicol). Confira a ficha de segurança.");
 if(/d[-– ]?limoneno|oleo de laranja/.test(n))return direct("d-Limoneno (solvente cítrico), na pureza indicada; não é essência de laranja.");
 if(/aguarras mineral/.test(n))return direct("Aguarrás mineral, solvente (não aguarrás vegetal); confira a ficha de segurança.");
 if(/fixador.*dipropilenoglicol|plastificante.*dipropilenoglicol|dipropilenoglicol/.test(n))return direct("Dipropilenoglicol (DPG), grau para a aplicação indicada.");
 if(/fixador de perfume/.test(n))return confirm("Fixador para perfumaria de ambientes; confirme comigo se o produto indicado é DPG ou outra base.");
 if(/plastificante/.test(n))return confirm("Plastificante para a aplicação da ficha; confirme o produto e a composição comigo.");
 if(/glicerina.*(?:ou|\/)|oleo de coco ou glicerina/.test(n))return confirm("Óleo de coco ou glicerina, conforme a opção da ficha; não são substitutos universais.");
 if(/glicerina/.test(n)&&!/base de glicerina/.test(n))return direct("Glicerina líquida (glicerol)"+(/vegetal/.test(n)?", de origem vegetal":"")+"; confira o grau indicado.");
 if(/oleo mineral/.test(n))return direct("Óleo mineral leve, grau adequado para a aplicação indicada.");
 if(/silicone.*fluorpolimero/.test(n))return confirm("Emulsão de silicone/fluorpolímero; confirme o tipo e teor ativo comigo.");
 if(/silicone.*siloxano|siloxano\/silano/.test(n))return confirm("Emulsão de silicone/siloxano ou silano indicada; confirme o produto e teor ativo.");
 if(/silicone.*emulsion|emulsao de silicone|oleo de silicone/.test(n))return confirm("Emulsão de silicone para a aplicação da ficha; confirme o tipo, grau e teor ativo. Não usar silicone puro como equivalente.");
 if(/emulsao de cera de carnauba/.test(n))return direct("Cera de carnaúba em emulsão aquosa, com o teor ativo indicado.");
 if(/cera de carnauba/.test(n))return direct("Cera de carnaúba"+(/grau 1/.test(n)?" grau 1":"")+"; não confundir com emulsão pronta.");
 if(/cera de polietileno/.test(n))return direct("Emulsão de cera de polietileno; confirme o teor ativo.");
 if(/parafina/.test(n))return direct("Parafina sólida (blocos ou apresentação da ficha).");
 if(/emulsao acrilica|polimero acrilico|copolimero acrilico|polimero sintetico/.test(n))return confirm("Emulsão/resina de copolímero acrílico para a aplicação indicada; confirme o grau e teor ativo.");
 if(/lubrificante polimerico/.test(n))return confirm("Lubrificante polimérico para a aplicação indicada; confirme o produto exato comigo.");
 if(/argila sintetica/.test(n))return confirm("Argila sintética polimérica para clay bar; confirme o material específico comigo.");
 if(/argila branca|caulim/.test(n)&&!/silica/.test(n))return direct("Argila branca (caulim), grau e granulometria indicados.");
 if(/silica ultrafina|caulim/.test(n))return confirm("Sílica ultrafina ou caulim, conforme a opção da ficha; confirme a granulometria.");
 if(/lanolina/.test(n))return direct("Lanolina"+(/anidra/.test(n)?" anidra (sem água)":"")+", grau indicado.");
 if(/ciclodextrina|absorvedor de odor/.test(n))return confirm("Ciclodextrina, absorvedor de odores; confirme o tipo (alfa, beta, gama ou modificado).");
 if(/complexo enzimatico|\blipase\b|\bprotease\b/.test(n))return confirm("Complexo enzimático para detergentes, com as enzimas indicadas; confirme atividade e compatibilidade.");
 if(/inibidor de corrosao/.test(n))return confirm("Inibidor de corrosão específico para o material e a formulação; confirme o produto comigo.");
 if(/filtro solar.*benzofenona|benzofenona[- ]?4/.test(n))return direct("Benzofenona-4 (filtro UV hidrossolúvel), grau especificado.");
 if(/filtro solar|filtro uv/.test(n))return confirm("Filtro UV hidrossolúvel; confirme o ativo exato e o grau comigo.");
 if(/zeolita/.test(n))return direct("Zeólita para detergentes, com tipo e granulometria indicados.");
 if(/extrato de aloe vera/.test(n))return direct("Extrato de aloe vera (babosa), grau e apresentação indicados.");
 if(/oleo essencial/.test(n)){
  if(/ou essencia/.test(n))return confirm("Óleo essencial ou essência, conforme a opção da ficha; não são equivalentes para toda aplicação.");
  return direct("Óleo essencial da planta indicada; confirme identidade e grau de uso.");
 }
 if(/^essencia|^fragrancia/.test(n)){
  if(/resistente a cloro/.test(n))return confirm("Fragrância específica para formulação clorada; confirme expressamente a compatibilidade comigo.");
  if(/pet|infantil|hipoalergen/.test(n))return confirm("Fragrância indicada à aplicação específica; confirme documentação e compatibilidade comigo, sem presumir segurança.");
  if(/em po|encapsulada/.test(n))return direct("Essência em pó encapsulada para a aplicação da ficha; conferir a apresentação.");
  if(/cosmetica|sabonete/.test(n))return direct("Essência cosmética para sabonete, na fragrância indicada.");
  return direct((productKey==="perf"?"Essência concentrada para perfumaria de ambientes":"Essência/fragrância para saneantes")+", no aroma e grau da ficha; confira compatibilidade com a base.");
 }
 if(/^corante/.test(n)){
  if(/base solvente/.test(n))return direct("Corante solúvel na base solvente, na cor indicada.");
  if(/em po/.test(n))return direct("Corante em pó para a aplicação da ficha, na cor indicada.");
  if(/sabonete/.test(n))return direct("Corante líquido próprio para sabonete, na cor indicada.");
  return direct("Corante para "+(productKey==="perf"?"perfumaria de ambientes":"saneantes")+", na cor da ficha e compatível com a base.");
 }
 if(/agua filtrada\/deionizada|agua deionizada/.test(n))return direct("Água filtrada/deionizada, conforme a ficha; deionizada também é chamada água desmineralizada.");
 if(/agua destilada/.test(n))return direct("Água destilada, encontrada em fornecedores de matérias-primas; não usar água perfumada.");
 if(/^agua da primeira lavagem do arroz/.test(n))return direct("Água reservada da primeira lavagem do arroz, conforme a ficha.");
 if(/^agua(?:\s+(?:quente|morna))?$/.test(n))return direct("Água da qualidade e temperatura indicadas no modo de preparo.");
 if(/vinagre/.test(n))return direct("Vinagre "+(/maca/.test(n)?"de maçã":/branco|alcool/.test(n)?"de álcool/branco":"da apresentação indicada")+", conforme a ficha.");
 if(/detergente.*louca/.test(n))return direct("Detergente de louça pronto, na apresentação indicada. Não misturar com saneantes clorados.");
 if(/condicionador de cabelo/.test(n))return direct("Condicionador capilar comum, conforme a ficha.");
 if(/amaciante comum/.test(n))return direct("Amaciante de roupas pronto, conforme a ficha.");
 if(/base de sabao glicerinada|base de glicerina/.test(n))return direct("Base glicerinada pronta para sabonetes, na apresentação indicada.");
 if(/sabonetes em barra/.test(n))return direct("Sabonete em barra, conforme a ficha.");
 if(/sabao de coco/.test(n))return direct("Sabão de coco em barra, conforme a apresentação indicada.");
 if(/sabao.*barra|barras de sabao/.test(n))return direct("Sabão em barra do tipo indicado, encontrado em mercado.");
 if(/amido liquido/.test(n))return direct("Amido líquido para uso têxtil, conforme a ficha.");
 if(/amido de milho|fecula de mandioca/.test(n))return direct(/fecula/.test(n)?"Amido de milho (maisena) ou fécula de mandioca, conforme a opção da ficha.":"Amido de milho (maisena).");
 if(/farinha de trigo/.test(n))return direct("Farinha de trigo comum, conforme a ficha.");
 if(/oleo de cozinha usado/.test(n))return direct("Óleo de cozinha usado, coado, conforme a ficha.");
 if(/oleo de coco/.test(n))return direct("Óleo de coco, na apresentação indicada.");
 if(/oleo vegetal comum/.test(n))return direct("Óleo vegetal de soja ou girassol, conforme a ficha.");
 if(/cascas de (?:laranja|frutas)/.test(n))return direct("Casca das frutas indicadas, conforme a ficha.");
 if(/suco de (?:\d+\s+)?limao/.test(n))return direct("Suco de limão, na apresentação indicada.");
 if(/cravo[s-]*da[- ]india|cravos-da-india/.test(n))return direct("Cravo-da-índia, especiaria inteira.");
 if(/canela em pau/.test(n))return direct("Canela em pau, especiaria de mercado.");
 if(/capim[- ]limao fresco/.test(n))return direct("Capim-limão (capim-cidreira), fresco ou seco conforme a ficha.");
 if(/acucar mascavo|rapadura/.test(n))return direct("Açúcar mascavo ou rapadura, conforme a ficha.");
 return confirm("Peça pelo nome completo da ficha; confirme a especificação comigo antes de comprar.");
}
/* A compact glossary, separate from the ingredient table. */
function miniGlossaryEntry(name,productKey){
 const raw=String(name),n=norm(raw).replace(/^lubrificante:\s*/,"");
 // Common shopping names need no second explanation; keep the glossary compact.
 if(/^(agua(?: quente| morna| destilada| da primeira lavagem do arroz)?|agua sanitaria(?: comum)?|vinagre(?: de alcool| branco| de maca| \(para borrifar depois\))?|detergente (?:neutro )?de louca(?: comum)?|condicionador de cabelo.*|amaciante comum|sal grosso(?: moido)?|sal fino|oleo de cozinha usado \(coado\)|oleo vegetal comum \(soja ou girassol\)|oleo de coco|farinha de trigo|amido de milho|amido de milho ou fecula de mandioca|cascas de .*|suco de .*|cravo[s]?-da-india|canela em pau.*|capim-limao fresco.*|acucar mascavo.*|sabao de coco.*|sabao (?:em barra|neutro em barra).*|barras de sabao.*|sabonetes em barra.*)$/.test(n))return null;
 if(/^agua\b/.test(n)&&!/oxigenada|sanitaria/.test(n))return null;
 if(/^(essencia|fragrancia|corante)\b/.test(n)&&!/cloro|encapsulada|em po|base solvente|infantil|hipoalergen|pet|resistente|compativel/.test(n))return null;
 if(/^oleo essencial\b/.test(n)&&!/ou essencia/.test(n))return null;
 const info=ingredientLegend(raw,productKey);
 let known=info.text.split(";")[0].replace(/\.$/,"").trim();
 // For ambiguous classes, show names suppliers use without claiming interchangeability.
 if(/hidrotropo/.test(n)&&!/xileno/.test(n))known="Ex.: xilenossulfonato de sódio (XSS/SXS; tipo a confirmar)";
 else if(/xileno\s*sulfonato|xilenosulfonato/.test(n))known="Xilenossulfonato de sódio (XSS/SXS)"+(/40\s*%/.test(n)?" 40%":"");
 else if(/\bni\s*[-–]?\s*9\b/.test(n))known="NI-9 (não iônico)";
 else if(/alcool graxo etoxilado\s*9\s*eo/.test(n))known="Álcool graxo etoxilado 9 EO";
 else if(/tensoativo nao ionico/.test(n)&&!/baixa espuma|baixo residuo|suave|premium|acido|compativel|neutro|ultrassuave/.test(n))known="Ex.: álcool graxo etoxilado (tipo a confirmar)";
 else if(/tensoativo nao ionico/.test(n)&&/acido|compativel|neutro|ultrassuave/.test(n))known="Tensoativo não iônico (grau da ficha, tipo a confirmar)";
 else if(/conservante/.test(n)&&!/benzisotiazolinona|benzoato de sodio/.test(n))known=(productKey==="perf"?"Conservante para perfumaria":"Conservante para saneantes")+" (ativo a confirmar)";
 else if(/quaternario de amonio/.test(n)&&!/esterquat|benzalconio|ddac/.test(n))known="Quaternário de amônio"+(/50\s*%/.test(n)?" 50%":"")+" (ativo a confirmar)";
 else if(/fixador de perfume/.test(n)&&!/dipropilenoglicol/.test(n))known="Fixador para perfumaria (tipo a confirmar)";
 else if(/edta dissodico/.test(n))known="EDTA dissódico (sequestrante)";
 else if(/^(coco\s*amida|cocamida)$/.test(n))known="Amida de coco (tipo a confirmar)";
 else if(/cloreto de sodio/.test(n))known="Sal (cloreto de sódio)";
 else if(/soda barrilha|barrilha|carbonato de sodio/.test(n))known="Barrilha (carbonato de sódio)";
 else if(/peroxido de hidrogenio|agua oxigenada/.test(n))known="Água oxigenada (na concentração da ficha)";
 else if(/alcool etilico ou isopropilico/.test(n))known="Etanol ou isopropanol (opção e graduação da ficha)";
 else if(/alcool etilico|alcool\s*\d/.test(n))known="Etanol / álcool etílico (graduação da ficha)";
 else if(/glicerina/.test(n)&&!/base de glicerina|oleo de coco/.test(n))known="Glicerol / glicerina líquida"+(/vegetal/.test(n)?" vegetal":"");
 else if(/d[-– ]?limoneno.*ou solvente citrico/.test(n))known="d-Limoneno ou solvente cítrico (opção da ficha)";
 else if(/d[-– ]?limoneno|oleo de laranja/.test(n))known="d-Limoneno (solvente cítrico)";
 else if(/silicone.*emulsion|emulsao de silicone|oleo de silicone/.test(n)&&!/fluorpolimero|siloxano/.test(n))known="Emulsão de silicone"+(n.match(/\d+(?:[,.]\d+)?\s*%/)?" "+n.match(/\d+(?:[,.]\d+)?\s*%/)[0]:"")+" (grau da ficha)";
 else if(/perolizante/.test(n)&&!/glicol|egds/.test(n))known="Perolizante para detergentes (tipo a confirmar)";
 else if(info.generic&&!/confirmar|conforme|indicado|indicada|especifica|confirme/.test(norm(known)))known+=" (especificação a confirmar)";
 if(/^(?:peça pelo nome completo da ficha|peca pelo nome completo da ficha)$/i.test(known))known=raw+" (especificação a confirmar)";
 if(/benzoato de sodio/.test(n))known=raw;
 if(/^(?:estabilizante de h2o2|neutralizante tea|fixador de aroma|fixador de fragrancia|solubilizante|emulsionante|espessante compativel|estabilizante compativel|agente |dispersante|polimero |resina |solvente )/.test(n)&&!known.includes("tipo a confirmar"))known=raw+" (tipo a confirmar)";
 if(/^(?:acido glicolico ou latico|acido latico ou glicolico|sebacato de sodio|abrasivo fino|carbomer ou gelificante)/.test(n))known=raw+" (opção da ficha)";
 if(known.length>140)known=known.slice(0,137).replace(/\s+\S*$/,"")+"…";
 return {name:raw,known,generic:info.generic};
}
function miniGlossaryEntries(f,productKey){
 const seen=new Set(),entries=[];
 for(const row of f.formula||[]){
  const name=String(row[0]),key=norm(name);if(seen.has(key))continue;seen.add(key);
  const item=miniGlossaryEntry(name,productKey);if(item)entries.push(item);
 }
 return entries;
}
function addMiniGlossary(root,f,productKey){
 const sections=[...root.querySelectorAll(".sb")];
 const errors=sections.find(el=>norm(el.querySelector(".bt")?.textContent)==="erros comuns")||sections.find(el=>norm(el.querySelector(".bt")?.textContent)==="fragrancia, cor e embalagem");
 if(!errors||root.querySelector("#ap-mini-glossary"))return;
 const entries=miniGlossaryEntries(f,productKey);
 const section=document.createElement("section");section.className="sb ap-mini-glossary";section.id="ap-mini-glossary";
 const title=document.createElement("div");title.className="bt";title.textContent="Glossário";section.append(title);
 if(!entries.length){const p=document.createElement("p");p.className="ap-note";p.textContent="Os ingredientes desta receita já estão identificados pelos nomes de compra.";section.append(p)}
 else{
  const table=document.createElement("table");table.className="ap-mini-gloss-table";
  table.innerHTML="<thead><tr><th>Insumo</th><th>Nome conhecido</th></tr></thead><tbody></tbody>";
  const body=table.querySelector("tbody");for(const entry of entries){
   const tr=document.createElement("tr"),a=document.createElement("td"),b=document.createElement("td");
   a.textContent=entry.name;b.textContent=entry.known;tr.append(a,b);body.append(tr);
  }
  section.append(table);
  const note=document.createElement("p");note.className="ap-note ap-mini-gloss-note";note.textContent="Respeite a especificação da ficha. Se o tipo ou teor não estiver indicado, confirme comigo.";section.append(note);
 }
 errors.before(section);
}

function enhance(){
 const root=M(),p=currentProduct();root.dataset.product=p?.theme||"auto";root.querySelectorAll('[data-ap="reading"] strong').forEach(el=>{el.textContent=document.documentElement.dataset.reading==="large"?"Texto maior · reduzir":"Aumentar texto"});
 if(["auto-form","limp-form"].includes(S.view)){
 const id=S.view==="auto-form"?S.autoForm:S.limpForm;
 const x=findFormula(id);if(x&&canRead(x.p,x.f)){
 const sections=[...root.querySelectorAll(".sb")],header=root.querySelector(".fh");
 const caut=sections.find(el=>el.querySelector(".bt")?.textContent==="Cuidados");
 if(!caut&&header){const warning=document.createElement("p");warning.className="ap-panel ap-note ap-safety";warning.textContent="Cuidados não informados neste material. Consulte o responsável técnico antes de fabricar ou aplicar.";header.after(warning)}
 if(caut&&header){caut.classList.add("ap-safety");header.after(caut)}
 if(header){
 const panel=document.createElement("div");panel.className="ap-form-actions";
 panel.innerHTML=btn("Ingredientes","jump",'data-target="ingredients"')+btn("Modo de preparo","jump",'data-target="prep"')+btn("Cuidados","jump",'data-target="safety"')+btn("Lista de compras","add-ingredients",'data-id="'+esc(id)+'"')+btn("Custo do lote","cost",'data-id="'+esc(id)+'"');
 header.after(panel);
 }
 for(const section of sections){const title=section.querySelector(".bt")?.textContent||"";if(title.startsWith("Fórmula para")){section.id="ap-ingredients";const note=document.createElement("p");note.className="ap-note";note.textContent="Quantidades conforme material original. Para outros volumes, fale comigo.";section.prepend(note)}
 if(title==="Cuidados")section.id="ap-safety";
 if(title==="Modo de Preparo"){section.id="ap-prep";const checked=get("steps:"+id,[]);section.querySelectorAll(".ps").forEach((row,i)=>{const cb=document.createElement("input");cb.type="checkbox";cb.checked=checked.includes(i);cb.dataset.apCheck="step";cb.dataset.id=id;cb.dataset.index=String(i);cb.setAttribute("aria-label","Marcar etapa "+(i+1)+" como conferida");row.append(cb)});const note=document.createElement("p");note.className="ap-note";note.textContent="Checklist de consulta, não substitui a leitura de todos os cuidados.";section.prepend(note);section.append(Object.assign(document.createElement("div"),{innerHTML:btn("Reiniciar checklist","reset-steps",'data-id="'+esc(id)+'"')}))}
 if(title==="Diluição"&&!(x.f.dil||[]).length){section.innerHTML='<div class="bt">Diluição</div><p class="ap-note">Informação não indicada neste material. Confirme com o suporte técnico antes de diluir.</p>'}
 }
 addScalePanel(root,x.f);
 addMiniGlossary(root,x.f,x.p.key);
 }
 }
 if(S.view==="supp"){const field=document.createElement("div");field.className="ap-search";field.innerHTML='<label for="ap-sup">Filtrar fornecedores</label><input id="ap-sup" type="search" placeholder="Nome, região ou insumo">';root.querySelector(".sah")?.after(field);const inp=field.querySelector("input");inp.addEventListener("input",()=>{const q=norm(inp.value);let region="";root.querySelectorAll(".sr,.sc").forEach(el=>{if(el.classList.contains("sr")){region=el.textContent;el.hidden=!!q&&!norm(region).includes(q)}else{el.hidden=!!q&&!norm(region+" "+el.textContent).includes(q)}})})}
 if(S.view==="legal"&&access("leg")){const complete=get("legal",[]);root.querySelectorAll("[data-action=leg-cap]").forEach(el=>{if(complete.includes(el.dataset.id)){const label=document.createElement("span");label.className="ap-tag";label.textContent="✓ Concluído";el.querySelector(".lg-body")?.append(label)}})}
 if(S.view==="legal-cap"&&access("leg")){const cap=LG.find(x=>x.id===S.legCap)||LG[0];const c=get("legal",[]);const el=document.createElement("div");el.className="ap-list";el.innerHTML=btn(c.includes(cap.id)?"✓ Capítulo concluído · desmarcar":"Marcar capítulo como concluído","legal-done",'data-id="'+esc(cap.id)+'"',"ap-primary")+btn("Voltar aos capítulos","legal");root.append(el)}
 if(S.view==="exclusiva"&&access("form")){const el=root.querySelector(".ex-box");if(el)el.classList.add("ap-exclusive-intro")}
 root.querySelectorAll("[data-action]").forEach(el=>{if(!/^(BUTTON|A|INPUT)$/.test(el.tagName)){el.tabIndex=0;el.setAttribute("role","button");el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();el.click()}})}});
}
const pages={start,cost,journal,shopping,tools:toolPage};
render=function(){if(pages[S.view]){M().innerHTML=rPreviewBar()+pages[S.view]();bindCommon();updProg()}else oldRender();enhance()};
updProg=function(){const owned=catalogs.filter(p=>access(p.key)).flatMap(p=>p.db);const n=owned.filter(f=>isVd(f.id)).length;const pf=$("pf");if(pf)pf.style.width=(owned.length?100*n/owned.length:0)+"%"};
const origNav=updNav;updNav=function(){origNav();document.querySelectorAll(".ni").forEach(el=>el.setAttribute("aria-current",el.classList.contains("on")?"page":"false"))};
document.addEventListener("click",e=>{const b=e.target.closest?.("[data-ap]");if(!b)return;const a=b.dataset.ap,id=b.dataset.id,i=Number(b.dataset.index);
 if(a==="formula"){openFormula(id);return}
 if(a==="reading"){const large=document.documentElement.dataset.reading==="large";document.documentElement.dataset.reading=large?"normal":"large";try{localStorage.setItem("ap2:reading",large?"normal":"large")}catch{};b.querySelector("strong").textContent=large?"Aumentar texto":"Texto maior · reduzir";return}
 if(a==="cost"){costContext=id||null;go("cost");return}
 if(a==="theme"){const t=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=t;localStorage.setItem("ap2:theme",t);return}
 if(a==="install"){openInst();return}if(a==="login"){_fapExitPreviewToLogin();return}
 if(a==="jump"){$("ap-"+b.dataset.target)?.scrollIntoView({block:"start",behavior:"smooth"});return}
 if(a==="add-ingredients"){const x=findFormula(id);if(!x||!canRead(x.p,x.f)||!profile())return;const list=get("shopping",[]);for(const q of x.f.formula||[]){const name=String(q[0]);if(!list.some(y=>y.name===name))list.push({name,done:false})}put("shopping",list.slice(0,300));go("shopping");return}
 if(a==="reset-steps"){const batch=b.dataset.batch||"";put("steps:"+id+(batch?":batch:"+batch:""),[]);document.querySelectorAll("#ap-prep input[data-ap-check=step]").forEach(cb=>{if(cb.dataset.id===id)cb.checked=false});return}
 if(a==="legal-done"){if(!access("leg"))return;const c=get("legal",[]);put("legal",c.includes(id)?c.filter(x=>x!==id):[...c,id]);render();return}
 if(a==="journal-delete"||a==="shopping-delete"){const key=a==="journal-delete"?"journal":"shopping";put(key,get(key,[]).filter((_,j)=>j!==i));render();return}
 if(["home","search","start","cost","journal","shopping","tools","gloss","supp","legal"].includes(a))go(a);
});
document.addEventListener("change",e=>{const b=e.target;if(b.dataset.apCheck==="step"){const x=findFormula(b.dataset.id);if(!x||!canRead(x.p,x.f))return;const k="steps:"+b.dataset.id+(b.dataset.batch?":batch:"+b.dataset.batch:""),i=Number(b.dataset.index),c=get(k,[]);put(k,b.checked?[...new Set([...c,i])]:c.filter(n=>n!==i))}else if(b.dataset.apCheck==="shopping"){const list=get("shopping",[]);if(list[Number(b.dataset.index)]){list[Number(b.dataset.index)].done=b.checked;put("shopping",list)}}});
document.addEventListener("submit",e=>{const f=e.target;if(!["ap-cost","ap-journal","ap-shopping"].includes(f.id))return;e.preventDefault();const d=new FormData(f);
 if(f.id==="ap-cost"){
 const price=d.get("price"),m=lotMetrics(Number(d.get("vol")),Number(d.get("raw")),Number(d.get("pack")),Number(d.get("other")),price===""||price===null?null:Number(price));
 const out=$("ap-cost-out");
 if(!m){out.textContent="Confira os valores informados.";return}
 const brl=x=>x.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),unit=["litro","kg","unidade"].includes(d.get("unit"))?d.get("unit"):"litro";
 const lines=["Custo total: "+brl(m.total),"Custo por "+unit+": "+brl(m.per)];
 if(m.sales!==null){lines.push("Receita estimada: "+brl(m.sales),(m.profit<0?"Prejuízo estimado: ":"Resultado estimado: ")+brl(Math.abs(m.profit)),m.margin===null?"Margem: não calculável sem receita":"Margem sobre venda: "+m.margin.toLocaleString("pt-BR",{maximumFractionDigits:2})+"%")}
 out.textContent=lines.join("\n");return;
 }
 if(!profile()){alert("Entre com seu e-mail de compra para salvar.");return}
 if(f.id==="ap-journal"){const name=String(d.get("name")).trim(),note=String(d.get("note")).trim();if(!name||!note)return;put("journal",[{name,note,date:new Date().toLocaleDateString("pt-BR")},...get("journal",[])].slice(0,100))}
 else{const name=String(d.get("item")).trim();if(!name)return;put("shopping",[...get("shopping",[]),{name,done:false}].slice(0,300))}
 render();
});
try{document.documentElement.dataset.theme=localStorage.getItem("ap2:theme")||"dark";document.documentElement.dataset.reading=localStorage.getItem("ap2:reading")==="large"?"large":"normal"}catch{}
const style=document.createElement("style");style.id="ap-app-only-2027";style.textContent=`
.ap-form select{width:100%;min-height:44px;border:1px solid var(--brd);border-radius:10px;padding:10px;background:var(--bg2);color:var(--txt);font:inherit;font-size:16px}
.ap-form output{white-space:pre-line;line-height:1.75}
.ap-form-actions button{min-height:44px;white-space:normal;overflow-wrap:normal;word-break:normal}
@media(max-width:600px){.ap-form-actions{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:8px 10px}.ap-form-actions button{grid-column:span 2;min-width:0;font-size:12px;padding:6px 4px}.ap-form-actions button:nth-child(n+4){grid-column:span 3}.sb{scroll-margin-top:205px}}
:root[data-reading=large] .fdm,:root[data-reading=large] .ptx,:root[data-reading=large] .ifd,:root[data-reading=large] .wtx,:root[data-reading=large] .ft td,:root[data-reading=large] .dt td,:root[data-reading=large] .ap-note,:root[data-reading=large] .ap-form label,:root[data-reading=large] .ap-result>span:not(.ap-tag){font-size:17px;line-height:1.65}
 :root[data-reading=large] .ftm{font-size:28px}
.ap-scale-panel{margin:0 0 15px;padding:14px;border:1px solid var(--brd);border-radius:12px;background:var(--card);display:grid;gap:10px;min-width:0}
.ap-scale-panel>strong{font-size:16px;line-height:1.35}.ap-scale-panel .ap-note{margin:0!important;line-height:1.55}
.ap-scale-presets{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
.ap-scale-presets button,.ap-scale-custom button,.ap-scale-reset{border:1px solid var(--brd);background:var(--bg2);color:var(--txt);min-height:44px;padding:7px 3px;border-radius:9px;font-family:inherit;font-weight:750;font-size:13px;cursor:pointer}
.ap-scale-presets button[aria-pressed=true]{background:var(--acl);color:#121212;border:1px solid var(--acl)}
.ap-scale-presets button:disabled{opacity:.42;cursor:not-allowed}
.ap-scale-custom{display:grid;gap:6px}.ap-scale-custom label{font-size:13px;color:var(--mut);font-weight:650}
.ap-scale-custom>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
.ap-scale-custom input{min-width:0;width:100%;min-height:44px;border:1px solid var(--brd);border-radius:9px;background:var(--bg2);color:var(--txt);padding:9px;font:inherit;font-size:16px}
.ap-scale-custom button{padding:9px 14px}.ap-scale-reset{width:100%;padding:8px}
.ap-scale-status{font-size:13px;font-weight:650;color:var(--acl);line-height:1.5}
@media(max-width:380px){.ap-scale-presets{grid-template-columns:repeat(3,minmax(0,1fr))}}
:root[data-reading=large] .ap-scale-status,:root[data-reading=large] .ap-scale-custom label{font-size:17px}
 #ap-mini-glossary{min-width:0;max-width:100%}
#ap-mini-glossary .ap-mini-gloss-table{width:100%;max-width:100%;table-layout:fixed;border-collapse:collapse;box-sizing:border-box}
#ap-mini-glossary .ap-mini-gloss-table th,#ap-mini-glossary .ap-mini-gloss-table td{box-sizing:border-box;min-width:0;padding:10px 9px;vertical-align:top;text-align:left;white-space:normal;overflow-wrap:anywhere;word-break:normal;font-family:inherit;line-height:1.45;border-bottom:1px solid var(--brd)}
#ap-mini-glossary .ap-mini-gloss-table th{background:var(--bg2);color:var(--mut);font-size:11px;font-weight:700;letter-spacing:.35px;text-transform:uppercase}
#ap-mini-glossary .ap-mini-gloss-table th:first-child{width:44%}
#ap-mini-glossary .ap-mini-gloss-table th:last-child{width:56%}
#ap-mini-glossary .ap-mini-gloss-table td{font-size:14px;font-weight:400;color:var(--txt)}
#ap-mini-glossary .ap-mini-gloss-table td:first-child{font-weight:700;color:var(--acl)}
#ap-mini-glossary .ap-mini-gloss-table tr:last-child td{border-bottom:none}
#ap-mini-glossary .ap-mini-gloss-note{margin:12px 0 0!important;white-space:normal;overflow-wrap:anywhere}
:root[data-reading=large] #ap-mini-glossary .ap-mini-gloss-table td{font-size:17px;line-height:1.65}
@media(max-width:380px){#ap-mini-glossary .ap-mini-gloss-table th,#ap-mini-glossary .ap-mini-gloss-table td{padding:9px 6px}}

`;document.head.append(style);
})();
