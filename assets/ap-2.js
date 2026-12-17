/* Auto Pro 2.0 — presentation layer; existing commercial flows remain intact. */
(function(){
"use strict";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const access=k=>!!(S.access[k]||S.access.admin||(k==="leg"&&S.access.base));
const products=[
 {key:"base",view:"auto",name:"Fórmula Auto Pro",sub:"80 fórmulas automotivas profissionais",icon:"⚡",price:"37,00",db:AF,cat:AC,action:"auto-form",theme:"auto"},
 {key:"limp",view:"limpeza",name:"50 Fórmulas de Limpeza",sub:"Dobre seu catálogo. Venda amaciante, detergente, desinfetante e muito mais.",icon:"🌿",price:"9,90",db:LF,cat:LC,action:"limp-form",theme:"clean"},
 {key:"leg",view:"legal",name:"Guia de Legalização",sub:"Guia incluso no curso completo; consulte os requisitos aplicáveis.",icon:"⚖️",price:"13,90",theme:"legal"},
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
function productCard(p){const unlocked=access(p.key),preview=p.key==="base"&&S.preview&&!unlocked;return '<article class="ap-product ap-'+p.theme+' '+(unlocked?"ap-owned":"ap-locked")+'"><div class="ap-product-top"><div class="ap-icon">'+p.icon+'</div><div><span class="ap-tag">'+(unlocked?"✓ ACESSO LIBERADO":preview?"PRÉVIA GRÁTIS":"🔒 CONTEÚDO ADICIONAL")+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.sub)+'</p></div></div><button type="button" class="ap-primary '+(!unlocked&&!preview?"ap-buy":"")+'" data-action="'+(unlocked||preview||p.key==="leg"?"go":"upsell")+'" data-v="'+p.view+'" data-key="'+p.key+'">'+(unlocked?(p.key==="form"?"Acompanhar e solicitar":"Acessar conteúdo"):preview?"Explorar prévia": p.key==="leg"?"Incluso no curso completo":"Desbloquear por R$ "+p.price)+'</button></article>'}
function tools(){return '<div class="ap-tools">'+[["📚","Glossário", "gloss"],["📍","Fornecedores","supp"],["🧮","Custo do lote","cost"],["📝","Caderno de produção","journal"],["🛒","Lista de compras","shopping"],["☀","Aparência","theme"]].map(([i,n,v])=>'<button type="button" class="ap-tool" data-ap="'+v+'"><span>'+i+'</span><strong>'+n+'</strong></button>').join("")+BO.map(b=>'<a class="ap-tool" href="'+esc(b.url)+'" target="_blank" rel="noopener"><span>'+esc(b.icon)+'</span><strong>'+esc(b.name)+'</strong><small>'+esc(b.desc)+' ↗</small></a>').join("")+'</div>'}
function supportNotice(){try{if(localStorage.getItem("nn_ok_v1"))return ""}catch(e){}return '<div class="nn"><span>🔔</span><div class="nt"><b>Novo número de suporte:</b> <a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">(11) 95507-3898</a> (João Silva)</div><button type="button" class="nx" data-nn="x" aria-label="Fechar aviso">×</button></div>'}
function home(){
 const owned=products.filter(p=>access(p.key)||(p.key==="base"&&S.preview));const locked=products.filter(p=>!owned.includes(p));
 const recent=get("recent",[]).map(findFormula).filter(x=>x&&canRead(x.p,x.f)).slice(0,3);
 return '<section class="wb ap-welcome"><span class="ap-eyebrow">FÓRMULA AUTO PRO</span><h1>O que vamos produzir hoje?</h1><p>Seu guia de fabricação automotiva, consulta técnica e desenvolvimento do negócio.</p><div class="ap-welcome-actions">'+btn("Comece aqui","start","","ap-primary")+btn("Buscar fórmulas","search")+'</div></section>'+supportNotice()+
 '<div class="ap-section-title"><h2>Minha biblioteca</h2><span>'+owned.length+' produto(s)</span></div><div class="ap-library">'+(owned.map(productCard).join("")||'<p class="ap-note">Escolha seu conteúdo abaixo ou entre com seu e-mail da compra.</p>')+'</div>'+
 (recent.length?'<div class="ap-section-title"><h2>Continue de onde parou</h2></div><div class="ap-list">'+cards(recent)+'</div>':"")+
 (locked.length?'<div class="ap-section-title"><h2>Amplie seu negócio</h2><span>Produtos opcionais</span></div><div class="ap-library">'+locked.map(productCard).join("")+'</div>':"")+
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
function cost(){return pageHead("Custo do lote","Informe seus custos reais. Não altera quantidades nem composições.")+'<div class="ap-list"><form id="ap-cost" class="ap-panel ap-form"><label>Volume produzido (litros)<input name="vol" type="number" min="0.01" step="any" required></label><label>Total de matérias-primas (R$)<input name="raw" type="number" min="0" step="any" required></label><label>Embalagens (R$)<input name="pack" type="number" min="0" step="any" value="0"></label><label>Outros custos do lote (R$)<input name="other" type="number" min="0" step="any" value="0"></label><button class="ap-primary" type="submit">Calcular custo</button><output id="ap-cost-out" aria-live="polite"></output><p class="ap-note">Estimativa com os valores que você informa. Consulte a ferramenta de precificação para definir preço de venda.</p></form></div>'}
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
rLegalCap=function(){if(!access("leg"))return oldLocked("⚖️","Guia de Legalização",CHECKOUT_URLS.leg,"R$ 13,90","leg");return oldCap()};
rLegal=function(){if(!access("leg"))return oldLegal();const complete=get("legal",[]);return oldLegal().replace('9 capítulos — venda do jeito certo',complete.length+' de '+LG.length+' capítulos concluídos')};
const stateFor=()=>({view:S.view,autoCat:S.autoCat,autoForm:S.autoForm,limpCat:S.limpCat,limpForm:S.limpForm,legCap:S.legCap,ap3Id:S.ap3Id,ap3Scope:S.ap3Scope,ap3Cat:S.ap3Cat,ap3Volume:S.ap3Volume});
go=function(view,extra={}){if(view!==S.view||Object.keys(extra).length){try{history.replaceState({ap:stateFor()},"");}catch{}}oldGo(view,extra);try{history.pushState({ap:stateFor()},"")}catch{}};
window.addEventListener("popstate",e=>{if(e.state?.ap){Object.assign(S,e.state.ap);render();updNav();window.scrollTo(0,0)}});
function openFormula(id){const x=findFormula(id);if(!x)return;const {p,f}=x;if(!canRead(p,f)&&(p.key!=="base"||!S.preview)){go(p.view);return}if(p.key==="base")go("auto-form",{autoCat:f.cat,autoForm:f.id});if(p.key==="limp")go("limp-form",{limpCat:f.cat,limpForm:f.id});}
function enhance(){
 const root=M(),p=currentProduct();root.dataset.product=p?.theme||"auto";
 if(["auto-form","limp-form"].includes(S.view)){
 const id=S.view==="auto-form"?S.autoForm:S.limpForm;
 const x=findFormula(id);if(x&&canRead(x.p,x.f)){
 const sections=[...root.querySelectorAll(".sb")],header=root.querySelector(".fh");
 const caut=sections.find(el=>el.querySelector(".bt")?.textContent==="Cuidados");
 if(!caut&&header){const warning=document.createElement("p");warning.className="ap-panel ap-note ap-safety";warning.textContent="Cuidados não informados neste material. Consulte o responsável técnico antes de fabricar ou aplicar.";header.after(warning)}
 if(caut&&header){caut.classList.add("ap-safety");header.after(caut)}
 if(header){
 const panel=document.createElement("div");panel.className="ap-form-actions";
 panel.innerHTML=btn("Ingredientes","jump",'data-target="ingredients"')+btn("Modo de preparo","jump",'data-target="prep"')+btn("Cuidados","jump",'data-target="safety"')+btn("Lista de compras","add-ingredients",'data-id="'+esc(id)+'"')+btn("Custo do lote","cost");
 header.after(panel);
 }
 for(const section of sections){const title=section.querySelector(".bt")?.textContent||"";if(title.startsWith("Fórmula para")){section.id="ap-ingredients";const note=document.createElement("p");note.className="ap-note";note.textContent="Quantidades conforme material original. Para outros volumes, confirme com o responsável técnico.";section.prepend(note)}
 if(title==="Cuidados")section.id="ap-safety";
 if(title==="Modo de Preparo"){section.id="ap-prep";const checked=get("steps:"+id,[]);section.querySelectorAll(".ps").forEach((row,i)=>{const cb=document.createElement("input");cb.type="checkbox";cb.checked=checked.includes(i);cb.dataset.apCheck="step";cb.dataset.id=id;cb.dataset.index=String(i);cb.setAttribute("aria-label","Marcar etapa "+(i+1)+" como conferida");row.append(cb)});const note=document.createElement("p");note.className="ap-note";note.textContent="Checklist de consulta, não substitui a leitura de todos os cuidados.";section.prepend(note);section.append(Object.assign(document.createElement("div"),{innerHTML:btn("Reiniciar checklist","reset-steps",'data-id="'+esc(id)+'"')}))}
 if(title==="Diluição"&&!(x.f.dil||[]).length){section.innerHTML='<div class="bt">Diluição</div><p class="ap-note">Informação não indicada neste material. Confirme com o suporte técnico antes de diluir.</p>'}
 }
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
 if(a==="theme"){const t=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=t;localStorage.setItem("ap2:theme",t);return}
 if(a==="install"){openInst();return}if(a==="login"){_fapExitPreviewToLogin();return}
 if(a==="jump"){$("ap-"+b.dataset.target)?.scrollIntoView({block:"start",behavior:"smooth"});return}
 if(a==="add-ingredients"){const x=findFormula(id);if(!x||!canRead(x.p,x.f)||!profile())return;const list=get("shopping",[]);for(const q of x.f.formula||[]){const name=String(q[0]);if(!list.some(y=>y.name===name))list.push({name,done:false})}put("shopping",list.slice(0,300));go("shopping");return}
 if(a==="reset-steps"){put("steps:"+id,[]);render();return}
 if(a==="legal-done"){if(!access("leg"))return;const c=get("legal",[]);put("legal",c.includes(id)?c.filter(x=>x!==id):[...c,id]);render();return}
 if(a==="journal-delete"||a==="shopping-delete"){const key=a==="journal-delete"?"journal":"shopping";put(key,get(key,[]).filter((_,j)=>j!==i));render();return}
 if(["home","search","start","cost","journal","shopping","tools","gloss","supp","legal"].includes(a))go(a);
});
document.addEventListener("change",e=>{const b=e.target;if(b.dataset.apCheck==="step"){const x=findFormula(b.dataset.id);if(!x||!canRead(x.p,x.f))return;const k="steps:"+b.dataset.id,i=Number(b.dataset.index),c=get(k,[]);put(k,b.checked?[...new Set([...c,i])]:c.filter(n=>n!==i))}else if(b.dataset.apCheck==="shopping"){const list=get("shopping",[]);if(list[Number(b.dataset.index)]){list[Number(b.dataset.index)].done=b.checked;put("shopping",list)}}});
document.addEventListener("submit",e=>{const f=e.target;if(!["ap-cost","ap-journal","ap-shopping"].includes(f.id))return;e.preventDefault();const d=new FormData(f);
 if(f.id==="ap-cost"){const v=Number(d.get("vol")),total=["raw","pack","other"].reduce((n,k)=>n+Number(d.get(k)),0);if(!(v>0)||!Number.isFinite(total))return;const brl=x=>x.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});$("ap-cost-out").textContent="Custo total: "+brl(total)+" · Por litro: "+brl(total/v);return}
 if(!profile()){alert("Entre com seu e-mail de compra para salvar.");return}
 if(f.id==="ap-journal"){const name=String(d.get("name")).trim(),note=String(d.get("note")).trim();if(!name||!note)return;put("journal",[{name,note,date:new Date().toLocaleDateString("pt-BR")},...get("journal",[])].slice(0,100))}
 else{const name=String(d.get("item")).trim();if(!name)return;put("shopping",[...get("shopping",[]),{name,done:false}].slice(0,300))}
 render();
});
(function(){
/* AP3: independent presentation and production planning, catalog unchanged. */
const B=(label,act,attrs="",cls="ap-secondary")=>'<button type="button" class="'+cls+'" data-v3="'+act+'" '+attrs+'>'+esc(label)+'</button>';
const money=n=>Number(n).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const num=n=>Number(n).toLocaleString("pt-BR",{maximumFractionDigits:3});
const owned=()=>catalogs.flatMap(p=>p.db.filter(f=>access(p.key)).map(f=>({p,f})));
const selected=()=>{const x=findFormula(S.ap3Id);return x&&access(x.p.key)&&!S.preview?x:null};
const go3=(view,id)=>go(view,id?{ap3Id:id}:{});
const attr=id=>'data-id="'+esc(id)+'"';
const title=(name,sub)=>pageHead(name,sub);
const field=(name,label,type="text",more="")=>'<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" '+more+'></label>';
const recordKey="v3lots",priceKey="v3prices",buyKey="v3shopping",studyKey="v3studied";
const production=f=>{
 const m=f.production;
 if(!m||m.approved!==true||typeof m.revision!=="string"||!m.revision||!Number.isFinite(m.base)||m.base<=0||!["L","kg"].includes(m.unit)||!Array.isArray(m.ingredients)||!m.ingredients.length||!Array.isArray(m.steps)||!m.steps.length)return null;
 if(!m.ingredients.every(i=>i&&typeof i.name==="string"&&i.name.trim()&&["L","mL","kg","g"].includes(i.unit)&&["fixed","adjust","complete"].includes(i.kind)&&(i.kind!=="fixed"||(Number.isFinite(i.qty)&&i.qty>0))&&(i.kind!=="complete"||(i.unit===m.unit))))return null;
 if(!m.steps.every(s=>s&&typeof s.text==="string"&&s.text.trim()&&(!s.seconds||(Number.isInteger(s.seconds)&&s.seconds>0&&s.seconds<=86400))))return null;
 return m;
};
const scale=(m,v)=>m.ingredients.map(i=>({...i,amount:i.kind==="fixed"?i.qty*v/m.base:null}));
const fmt=i=>i.kind==="complete"?"Completar até o lote":i.kind==="adjust"?"Ajustar conforme ficha":num(i.amount)+" "+i.unit;
const mqty=(i)=>i.unit==="mL"?[i.amount/1000,"L"]:i.unit==="g"?[i.amount/1000,"kg"]:[i.amount,i.unit];
const state=()=>get("v3state",null);
function selectCards(list){return list.map(({p,f})=>'<button class="ap-result v3-result" data-ap="formula" data-id="'+esc(f.id)+'"><span class="ap-small">'+esc(f.catName||p.name)+'</span><strong>'+esc(f.title)+'</strong><span>'+esc(f.desc||"")+'</span><span class="v3-tags">'+(production(f)?'<span>Ficha revisada</span>':'<span>Ficha de referência</span>')+(get(studyKey,[]).includes(f.id)?'<span>Estudada</span>':'')+(isFav(f.id)?'<span>♡ Salva</span>':'')+'</span></button>').join("")}
const art=(cat)=>({"limpeza-externa":"🚘","linha-pesada":"🚛","acabamento-brilho":"✨","limpeza-interna":"🧽","aromatizacao":"🌿","limpeza-lavanderia":"🧺","limpeza-cozinha":"🍽️","limpeza-banheiro":"🚿","limpeza-pisos":"🧹","limpeza-multiuso":"🧴","limpeza-industrial":"🏭"})[cat]||"⚗️";
rHome=function(){
 const o=products.filter(p=>access(p.key)||(p.key==="base"&&S.preview)),l=products.filter(p=>!o.includes(p));
 const recent=get("recent",[]).map(findFormula).filter(x=>x&&canRead(x.p,x.f)).slice(0,3);
 return '<section class="wb v3-hero"><div class="v3-orbit"></div><span class="v3-kicker">LUVERIS DIGITAL · ÁREA DO ALUNO</span><h1>Sua fábrica,<br>na palma da mão.</h1><p>Aprenda, organize e produza com confiança.</p><button class="v3-search" data-ap="search">⌕ &nbsp; Buscar produto ou ingrediente</button><div class="v3-actions">'+B("Minha primeira fábrica","journey","","ap-primary")+B("Novidades","news")+'</div></section>'+supportNotice()+
 '<div class="ap-section-title"><h2>Minha biblioteca</h2><span>Seu acesso</span></div><div class="ap-library">'+(o.map(productCard).join("")||'<p class="ap-note">Entre com o e-mail da compra.</p>')+'</div>'+
 (o.some(p=>p.db&&access(p.key))?'<div class="v3-hub"><div class="ap-section-title"><h2>Explore por categoria</h2></div><div class="v3-cats">'+o.filter(p=>p.db&&access(p.key)).flatMap(p=>p.cat.map(c=>'<button class="v3-cat" data-v3="catalog" data-scope="'+esc(p.key)+'" data-cat="'+esc(c.id)+'"><span class="v3-cat-art">'+art(c.id)+'</span><strong>'+esc(c.name)+'</strong><small>'+p.db.filter(f=>f.cat===c.id).length+' fichas</small></button>')).join("")+'</div></div>':'')+
 '<div class="ap-section-title"><h2>Ferramentas rápidas</h2></div><div class="v3-quick">'+[["🧮","Custos","cost"],["🛒","Compras","buy"],["📋","Meus lotes","lots"],["📚","Insumos","gloss"],["🏷️","Rótulos","tools"],["🛟","Solução de problemas","help"]].map(([i,n,a])=>'<button data-v3="'+a+'"><span>'+i+'</span><strong>'+n+'</strong></button>').join("")+'</div>'+
 (recent.length?'<div class="ap-section-title"><h2>Continue de onde parou</h2></div><div class="ap-list">'+selectCards(recent)+'</div>':'')+
 '<div class="ap-section-title"><h2>Ferramentas e bônus</h2></div>'+tools()+
 (l.length?'<div class="ap-section-title"><h2>Amplie seu negócio</h2><span>Opcional</span></div><div class="ap-library">'+l.map(productCard).join("")+'</div>':'')+
 '<div class="ap-support-card"><h3>Precisa de ajuda?</h3><p>Conte com o suporte especializado.</p><a class="ap-secondary" target="_blank" rel="noopener" href="https://wa.me/'+WA+'">Falar com João</a>'+btn("Instalar aplicativo","install")+B("Meus dados","backup")+(S.preview?btn("Já comprei · entrar","login"):"")+'</div>';
};
function catalog(){
 const p=catalogs.find(p=>p.key===S.ap3Scope&&access(p.key));if(!p)return title("Catálogo","Entre para consultar seus produtos.");
 const fs=p.db.filter(f=>!S.ap3Cat||f.cat===S.ap3Cat);
 return title(p.name,"Encontre a ficha mais adequada à sua necessidade.")+'<div class="ap-search"><label>Filtrar por categoria<select id="v3-catfilter"><option value="">Todas</option>'+p.cat.map(c=>'<option value="'+esc(c.id)+'" '+(S.ap3Cat===c.id?"selected":"")+'>'+esc(c.name)+'</option>').join("")+'</select></label><label>Filtrar por situação<select id="v3-filter"><option value="">Todas</option><option value="saved">Salvas</option><option value="studied">Estudadas</option><option value="approved">Revisadas</option><option value="economic">Econômicas (classificadas)</option><option value="premium">Premium (classificadas)</option><option value="beginner">Iniciantes (classificadas)</option></select></label><label>Pesquisar<input id="v3-query" type="search" placeholder="Nome, ingrediente..."></label></div><div class="ap-list" id="v3-catalog-results">'+selectCards(fs.map(f=>({p,f})))+'</div>';
}
function filterCatalog(){const p=catalogs.find(p=>p.key===S.ap3Scope&&access(p.key));if(!p)return;const q=norm($("v3-query")?.value||""),cat=$("v3-catfilter")?.value||"",filter=$("v3-filter")?.value||"";S.ap3Cat=cat;const fs=p.db.filter(f=>(!cat||f.cat===cat)&&norm([f.title,f.desc,...(f.formula||[]).map(i=>i[0])].join(" ")).includes(q)&&(!filter||(filter==="saved"?isFav(f.id):filter==="studied"?get(studyKey,[]).includes(f.id):filter==="approved"?!!production(f):production(f)?.classification?.includes(filter))));$("v3-catalog-results").innerHTML=fs.length?selectCards(fs.map(f=>({p,f}))):'<p class="ap-empty">Nenhuma ficha nesta seleção.</p>'}
const journeySteps=[["Escolha sua primeira linha","Explore as fichas e priorize produtos de menor complexidade após revisão técnica.","catalog"],["Organize os insumos","Confira concentração, fornecedor e equipamentos.","buy"],["Planeje seu lote","Use uma ficha revisada e faça o piloto indicado.","lots"],["Calcule e precifique","Registre suas cotações e despesas reais.","cost"],["Crie sua marca","Use os geradores de rótulo e ficha técnica.","tools"],["Prepare a comercialização","Confira as orientações de regularização aplicáveis.","legal"]];
function journey(){const done=get("v3journey",[]);return title("Minha primeira fábrica","Uma jornada prática, do planejamento à comercialização.")+'<div class="ap-list"><div class="ap-panel"><strong>'+done.length+' de '+journeySteps.length+' etapas conferidas</strong><progress max="6" value="'+done.length+'"></progress></div>'+journeySteps.map(([n,d,a],i)=>'<article class="ap-panel"><span class="ap-tag">ETAPA '+(i+1)+'</span><h3>'+n+'</h3><p>'+d+'</p><div class="v3-actions">'+B("Abrir ferramenta",a,'data-scope="base"')+'<label><input type="checkbox" data-v3check="journey" data-index="'+i+'" '+(done.includes(i)?"checked":"")+'> Conferida</label></div></article>').join("")+'</div>'}
function news(){return title("Novidades","Histórico de versões e melhorias.")+'<div class="ap-list"><article class="ap-panel"><span class="ap-tag">Versão 3.0 · interface</span><h3>Uma nova experiência de consulta</h3><p>Organização, caderno de lotes, planejamento e novas ferramentas. A atualização técnica das fórmulas é independente.</p></article>'+owned().filter(x=>production(x.f)).map(({f})=>'<article class="ap-panel"><h3>'+esc(f.title)+'</h3><p>Revisão '+esc(production(f).revision)+'</p>'+B("Consultar","formula",attr(f.id))+'</article>').join("")+'</div>'}
function help(){const x=selected();return title("Solução de problemas",x?x.f.title:"Escolha uma fórmula ou descreva o que aconteceu.")+'<div class="ap-list">'+[["Produto ralo ou afinou","Registre pH, temperatura, tempo de repouso, concentração e fornecedor dos insumos. Compare com a ficha; não corrija às cegas."],["Separação ou grumos","Interrompa o envase e registre aparência, ordem de adição e tempo. Não misture outros produtos para tentar recuperar."],["Limpeza insuficiente","Confira diluição, superfície, tempo de contato e aplicação previstos na ficha."],["Pouca espuma","Verifique água, diluição e equipamento. Espuma não é medida direta de detergência."],["Custo elevado","Confira as cotações na calculadora. Não substitua insumos sem equivalência técnica."],["Insumo indisponível","Consulte o glossário e solicite orientação antes de substituir."]].map(([q,a])=>'<details class="ap-panel"><summary>'+q+'</summary><p>'+a+'</p><a class="ap-secondary" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Olá João! "+(x?x.f.title+" ("+x.f.id+") — ":"")+q+". Pode me orientar?")+'">Pedir orientação</a></details>').join("")+'</div>'}
function planner(){const x=selected();if(!x)return title("Planejar fabricação","Escolha uma fórmula na biblioteca.");const {f}=x,m=production(f);return title(f.title,"Planejamento do lote")+'<div class="ap-list"><article class="ap-panel">'+(m?'<form id="v3-plan" class="ap-form"><label>Quantidade ('+m.unit+')<input type="number" name="volume" min="0.001" step="any" required value="'+esc(m.pilot||m.base)+'"></label><p>Revisão '+esc(m.revision)+'</p><button class="ap-primary">Calcular ingredientes</button></form><div id="v3-scaled"></div>':'<p>O escalonamento automático será disponibilizado quando esta ficha tiver quantidades e critérios de ajuste aprovados. Por enquanto, consulte a composição original.</p>'+B("Voltar à fórmula","formula",attr(f.id)))+'</article></div>'}
function showScale(v){const x=selected(),m=x&&production(x.f);if(!m||!Number.isFinite(v)||v<=0)return;S.ap3Volume=v;const list=scale(m,v);$("v3-scaled").innerHTML='<table class="ft"><thead><tr><th>Insumo</th><th>Quantidade</th></tr></thead><tbody>'+list.map(i=>'<tr><td>'+esc(i.name)+'</td><td>'+esc(fmt(i))+'</td></tr>').join("")+'</tbody></table><div class="v3-actions">'+B("Lista de compras","add-plan")+B("Calcular custo","cost-plan")+B("Iniciar fabricação","run","","ap-primary")+'</div>'}
function buy(){const items=get(buyKey,[]);return title("Lista de compras inteligente","Organize quantidades por fórmula; itens de ajuste precisam de conferência.")+'<div class="ap-list"><form id="v3-buy" class="ap-panel ap-form">'+field("name","Matéria-prima","text","required maxlength=120")+field("quantity","Quantidade / unidade","text","required maxlength=80")+'<button class="ap-primary">Adicionar item</button></form>'+items.map((i,n)=>'<article class="ap-panel"><label><input type="checkbox" data-v3check="buy" data-index="'+n+'" '+(i.done?"checked":"")+'> '+esc(i.name)+'</label><p>'+esc(i.quantity)+'</p>'+B("Remover","buy-delete",'data-index="'+n+'"')+'</article>').join("")+B("Lista anterior","old-buy")+'</div>'}
function costPlan(){const x=selected(),m=x&&production(x.f);if(!m||!S.ap3Volume)return cost();const list=scale(m,S.ap3Volume).filter(i=>i.kind==="fixed");const saved=get(priceKey,{});return title("Custo do lote",x.f.title)+'<div class="ap-list"><form class="ap-panel ap-form" id="v3-cost">'+list.map((i,n)=>{const [q,u]=mqty(i);return field("p"+n,i.name+" · "+num(q)+" "+u+" — R$/"+u,"number",'min="0" step="any" required value="'+esc(saved[i.name+"|"+u]??"")+'"')}).join("")+field("extra","Água, ingredientes de ajuste, embalagens e demais custos (R$)","number",'required min="0" step="any"')+field("sale","Preço de venda por "+m.unit+" (R$)","number",'min="0" step="any"')+'<button class="ap-primary">Calcular</button><output id="v3-cost-out" aria-live="polite"></output></form></div>'}
function lots(){const records=get(recordKey,[]);return title("Meus lotes","Caderno de produção local. Registre o que realmente observou.")+'<div class="ap-list"><form class="ap-panel ap-form" id="v3-lot">'+field("name","Produto ou código do lote","text","required maxlength=120")+field("quantity","Quantidade e unidade","text","required maxlength=40")+field("ph","pH medido (se aplicável)","text","maxlength=20")+field("visc","Viscosidade / aparência","text","maxlength=120")+field("cost","Custo total (R$)","number",'min="0" step="any"')+'<label>Resultado e observações<textarea name="note" maxlength="2000" rows="4"></textarea></label><button class="ap-primary">Registrar lote</button></form>'+records.map((r,n)=>'<article class="ap-panel"><span class="ap-tag">'+esc(r.date)+'</span><h3>'+esc(r.name)+'</h3><p>'+esc([r.quantity,r.ph?"pH "+r.ph:"",r.visc,r.cost?"Custo R$ "+r.cost:""].filter(Boolean).join(" · "))+'</p><p class="ap-pre">'+esc(r.note)+'</p>'+B("Excluir","lot-delete",'data-index="'+n+'"')+'</article>').join("")+B("Caderno anterior","old-journal")+'</div>'}
function run(){const x=selected(),m=x&&production(x.f),v=S.ap3Volume;if(!m||!v)return planner();let st=state();if(!st||st.id!==x.f.id||st.rev!==m.revision||st.volume!==v)st={id:x.f.id,rev:m.revision,volume:v,step:0,end:null};if(!Number.isInteger(st.step)||st.step<0||st.step>=m.steps.length)st.step=0;put("v3state",st);const s=m.steps[st.step];return title("Modo fabricação",x.f.title)+'<div class="ap-list"><article class="ap-panel v3-run"><span class="ap-tag">Etapa '+(st.step+1)+' de '+m.steps.length+'</span><progress max="'+m.steps.length+'" value="'+st.step+'"></progress><h3>'+esc(s.text)+'</h3>'+(s.seconds?'<p>Tempo indicado: '+num(s.seconds/60)+' min</p><output id="v3-timer"></output>'+B("Iniciar temporizador","timer"):'')+'<div class="v3-actions">'+(st.step?B("Anterior","prev"):"")+B(st.step===m.steps.length-1?"Concluir e registrar":"Próxima etapa","next","","ap-primary")+'</div></article></div>'}
function backup(){return title("Meus dados","Anotações locais, sem sincronização automática.")+'<div class="ap-list"><article class="ap-panel"><h3>Backup privado</h3><p>Exporte seus registros deste aparelho. O arquivo pode conter informações do seu negócio; guarde-o em local seguro.</p>'+B("Exportar meus dados","export","","ap-primary")+'<label>Restaurar registros de backup<input id="v3-import" type="file" accept="application/json,.json"></label><p>Importar substitui somente os registros locais da versão 3.0, após confirmação.</p></article></div>'}
Object.assign(pages,{v3catalog:catalog,v3journey:journey,v3news:news,v3help:help,v3plan:planner,v3buy:buy,v3cost:costPlan,v3lots:lots,v3run:run,v3backup:backup});
let timer=null;
const stopTimer=()=>{if(timer){clearInterval(timer);timer=null}};
function tick(){const out=$("v3-timer");if(!out){stopTimer();return}const st=state();if(!st?.end){out.textContent="Temporizador não iniciado";return}const left=Math.max(0,Math.ceil((st.end-Date.now())/1000));out.textContent=left?Math.floor(left/60)+":"+String(left%60).padStart(2,"0"):"Tempo concluído — confira a etapa";if(!left)stopTimer()}
function v3Enhance(){
 stopTimer();
 if(S.view==="v3run"){tick();if($("v3-timer"))timer=setInterval(tick,1000)}
 if(S.view==="v3catalog"){["v3-catfilter","v3-filter","v3-query"].forEach(id=>$(id)?.addEventListener(id==="v3-query"?"input":"change",filterCatalog))}
 if(["auto","limpeza"].includes(S.view)){const p=products.find(x=>x.view===S.view);if(p&&access(p.key)){const el=document.createElement("div");el.className="v3-actions v3-pad";el.innerHTML=B("Explorar com filtros","catalog",'data-scope="'+p.key+'"',"ap-primary");M().querySelector(".sah")?.after(el);M().querySelectorAll(".cc").forEach(e=>{const c=e.dataset.cat;if(c){e.classList.add("v3-category-card");e.style.setProperty("--v3-category",c.includes("pesada")?"#ec9b45":"#0bbbd0")}})}}
 if(!["auto-form","limp-form"].includes(S.view))return;
 const id=S.view==="auto-form"?S.autoForm:S.limpForm,x=findFormula(id);if(!x||!access(x.p.key))return;
 const {f}=x,m=production(f),h=M().querySelector(".fh");if(!h)return;
 const unit=M().querySelector("#ap-ingredients .bt");if(unit)unit.textContent=m?"Composição — "+num(m.base)+" "+m.unit:"Composição de referência";if(m){const tbl=M().querySelector("#ap-ingredients tbody");if(tbl)tbl.innerHTML=scale(m,m.base).map(i=>'<tr><td>'+esc(i.name)+'</td><td>'+esc(fmt(i))+'</td></tr>').join("");}
 const pane=document.createElement("section");pane.className="ap-panel v3-fiche v3-pad";
 pane.innerHTML='<span class="ap-tag">'+(m?"Ficha revisada · "+esc(m.revision):"Ficha de referência")+'</span><div class="v3-actions">'+B("Planejar fabricação","plan",attr(id),"ap-primary")+B(get(studyKey,[]).includes(id)?"✓ Estudada":"Marcar como estudada","study",attr(id))+B("Solução de problemas","help",attr(id))+B("Registrar lote","lots")+B("Compras da ficha","buy-reference",attr(id))+'</div><div class="v3-actions"><a class="ap-secondary" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Olá João! Tenho uma dúvida sobre "+f.title+" ("+f.id+").")+'">Dúvida sobre esta fórmula</a>'+B("Copiar nome do produto","copy-name",attr(id))+B("Fornecedores","supp")+B("Glossário","gloss")+B("Ferramentas de rótulo e ficha","tools")+'</div>'+(m&&m.commercial?'<p>'+esc(m.commercial)+'</p>':'<p class="ap-note">Consulte a calculadora para estimar custos reais. Antes de produzir em escala, confira um pequeno lote e ajuste sob orientação técnica.</p>');
 h.after(pane);
 if(/radiador|arrefecimento/i.test(f.title)){const p=document.createElement("p");p.className="ap-panel ap-safety";p.textContent="Antes da revenda, é necessário realizar testes de corrosão e desempenho.";pane.after(p)}
}
const render2=render;render=function(){render2();v3Enhance()};
document.addEventListener("click",e=>{const b=e.target.closest?.("[data-v3]");if(!b)return;const a=b.dataset.v3,id=b.dataset.id,i=Number(b.dataset.index);
 if(a==="catalog"){let p=catalogs.find(p=>p.key===b.dataset.scope&&access(p.key))||catalogs.find(p=>access(p.key));if(p)go("v3catalog",{ap3Scope:p.key,ap3Cat:b.dataset.cat||""});else go("home");return}
 if(a==="formula"){if(id)openFormula(id);return}
 if(a==="plan"){go("v3plan",{ap3Id:id,ap3Volume:null});return}
 if(a==="help"){go("v3help",{ap3Id:id||null});return}
 if(a==="study"){const x=findFormula(id);if(!x||!access(x.p.key)||!profile())return;let ar=get(studyKey,[]);put(studyKey,ar.includes(id)?ar.filter(x=>x!==id):[...ar,id]);render();return}
 if(a==="buy-reference"){const x=findFormula(id);if(!x||!access(x.p.key)||!profile())return;const ar=get(buyKey,[]);for(const item of x.f.formula||[]){const name=String(item[0]),quantity=String(item[1]||"Conferir na ficha");if(!ar.some(r=>r.name===name&&r.quantity===quantity&&!r.done))ar.push({name,quantity,done:false})}put(buyKey,ar.slice(0,500));go("v3buy");return}
 if(a==="copy-name"){const x=findFormula(id);if(x&&access(x.p.key))navigator.clipboard?.writeText(x.f.title).then(()=>{b.textContent="Nome copiado"}).catch(()=>{b.textContent="Não foi possível copiar"});return}
 if(a==="add-plan"){const x=selected(),m=x&&production(x.f),v=S.ap3Volume;if(!m||!v||!profile())return;const ar=get(buyKey,[]);for(const ing of scale(m,v)){if(ing.kind==="fixed"){const [q,u]=mqty(ing);let old=ar.find(r=>r.name===ing.name&&r.unit===u&&Number.isFinite(r.amount)&&!r.done);if(old){old.amount+=q;old.quantity=num(old.amount)+" "+u}else ar.push({name:ing.name,amount:q,unit:u,quantity:num(q)+" "+u,done:false})}else ar.push({name:ing.name,quantity:fmt(ing),done:false})}put(buyKey,ar.slice(0,500));go("v3buy");return}
 if(a==="cost-plan"){go("v3cost");return}
 if(a==="run"){go("v3run");return}
 if(["timer","prev","next"].includes(a)){const x=selected(),m=x&&production(x.f),st=state();if(!m||!st||st.id!==x.f.id||st.rev!==m.revision)return;const s=m.steps[st.step];if(a==="timer"){if(!s.seconds)return;st.end=Date.now()+s.seconds*1000;put("v3state",st);render()}else if(a==="prev"){st.step=Math.max(0,st.step-1);st.end=null;put("v3state",st);render()}else{if(st.end&&Date.now()<st.end&&!confirm("O tempo indicado ainda não terminou. Avançar mesmo assim?"))return;if(st.step===m.steps.length-1){put("v3state",null);go("v3lots");const f=$("v3-lot");if(f){f.elements.name.value=x.f.title;f.elements.quantity.value=num(st.volume)+" "+m.unit}}else{st.step++;st.end=null;put("v3state",st);render()}}return}
 if(["buy-delete","lot-delete"].includes(a)){let k=a==="buy-delete"?buyKey:recordKey;if(confirm("Excluir este registro?")){put(k,get(k,[]).filter((_,j)=>j!==i));render()}return}
 if(a==="export"){if(!profile()){alert("Entre com seu e-mail de compra para exportar.");return}const data={version:3,records:{}};for(const k of [recordKey,buyKey,studyKey,"v3journey",priceKey])data.records[k]=get(k,k===priceKey?{}:[]);const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"})),link=document.createElement("a");link.href=u;link.download="auto-pro-backup.json";link.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
 const routes={journey:"v3journey",news:"v3news",buy:"v3buy",lots:"v3lots",backup:"v3backup",cost:"cost",tools:"tools",gloss:"gloss",supp:"supp",legal:"legal","old-buy":"shopping","old-journal":"journal"};if(routes[a])go(routes[a]);
});
document.addEventListener("change",async e=>{const t=e.target;
 if(t.dataset.v3check==="journey"){let v=get("v3journey",[]),i=Number(t.dataset.index);put("v3journey",t.checked?[...new Set([...v,i])]:v.filter(x=>x!==i));render()}
 if(t.dataset.v3check==="buy"){const ar=get(buyKey,[]);if(ar[Number(t.dataset.index)]){ar[Number(t.dataset.index)].done=t.checked;put(buyKey,ar)}}
 if(t.id==="v3-import"){try{const file=t.files?.[0];if(!profile()||!file||file.size>1000000)throw Error();const b=JSON.parse(await file.text());if(b.version!==3||!b.records)throw Error();const r=b.records;for(const k of [recordKey,buyKey,studyKey,"v3journey"])if(!Array.isArray(r[k])||r[k].length>500)throw Error();if(!r[recordKey].every(x=>x&&typeof x.name==="string"&&typeof x.note==="string")||!r[buyKey].every(x=>x&&typeof x.name==="string"&&typeof x.quantity==="string")||!r[studyKey].every(x=>typeof x==="string")||!r.v3journey.every(x=>Number.isInteger(x)&&x>=0&&x<6)||!r[priceKey]||typeof r[priceKey]!=="object"||Array.isArray(r[priceKey]))throw Error();if(confirm("Substituir registros locais da versão 3.0?")){for(const k of [recordKey,buyKey,studyKey,"v3journey",priceKey])put(k,r[k]);alert("Backup restaurado.");render()}}catch{alert("Arquivo inválido ou usuário não identificado.")}}
});
document.addEventListener("submit",e=>{const f=e.target;if(!["v3-plan","v3-cost","v3-lot","v3-buy"].includes(f.id))return;e.preventDefault();const d=new FormData(f);if(f.id==="v3-plan"){showScale(Number(d.get("volume")));return}
 if(!profile()){alert("Entre com seu e-mail de compra para salvar.");return}
 if(f.id==="v3-buy"){const ar=get(buyKey,[]);ar.push({name:String(d.get("name")).trim(),quantity:String(d.get("quantity")).trim(),done:false});put(buyKey,ar.slice(0,500));render();return}
 if(f.id==="v3-lot"){const r=Object.fromEntries(d);r.date=new Date().toLocaleString("pt-BR");put(recordKey,[r,...get(recordKey,[])].slice(0,500));render();return}
 if(f.id==="v3-cost"){const x=selected(),m=x&&production(x.f),v=S.ap3Volume;if(!m||!v)return;const list=scale(m,v).filter(i=>i.kind==="fixed"),prices=get(priceKey,{});let total=Number(d.get("extra"));for(let j=0;j<list.length;j++){const [q,u]=mqty(list[j]),p=Number(d.get("p"+j));if(!Number.isFinite(p)||p<0)return;prices[list[j].name+"|"+u]=p;total+=q*p}put(priceKey,prices);const sale=Number(d.get("sale"));$("v3-cost-out").textContent="Custo total: "+money(total)+" · "+money(total/v)+"/"+m.unit+(sale>0?" · Resultado antes de despesas não incluídas: "+money(sale*v-total):"")}
});
})();
try{document.documentElement.dataset.theme=localStorage.getItem("ap2:theme")||"dark"}catch{}
})();
