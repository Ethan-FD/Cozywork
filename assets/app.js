const ICONS={"leaf": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/></svg>", "sun": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41\"/></svg>", "heart": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/></svg>", "sparkles": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z\"/><path d=\"M5 3v4M19 17v4M3 5h4M17 19h4\"/></svg>", "users": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75\"/></svg>", "sliders": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4\"/></svg>", "truck": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/></svg>", "gem": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 3h12l4 6-10 13L2 9Z\"/><path d=\"M11 3 8 9l4 13 4-13-3-6M2 9h20\"/></svg>", "mail": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/></svg>", "building": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"/><path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4\"/></svg>", "up": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 7h10v10M7 17 17 7\"/></svg>", "right": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12h14M12 5l7 7-7 7\"/></svg>", "check": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M20 6 9 17l-5-5\"/></svg>", "menu": "<svg class=\"i i-open\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg><svg class=\"i i-close\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg>", "close": "<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg>"};
const PRODUCTS={
 "sub-essentiel":{img:"assets/images/vignettes/abonnement-essentiel-cozywork-vignette.jpg",name:"Abonnement Essentiel",price:19.90,desc:"Par collaborateur / mois"},
 "sub-confort":{img:"assets/images/vignettes/abonnement-confort-cozywork-vignette.jpg",name:"Abonnement Confort",price:40.00,desc:"Par collaborateur / mois"},
 "sub-premium":{img:"assets/images/vignettes/abonnement-premium-cozywork-vignette.jpg",name:"Abonnement Premium",price:60.00,desc:"Par collaborateur / mois"},
 welcome:{img:"assets/images/vignettes/box-bienvenue-cozywork-vignette.jpg",name:"Box Bienvenue",price:39.90,desc:"Box d’intégration / personne"},
 christmas:{img:"assets/images/vignettes/box-fetes-fin-annee-cozywork-vignette.jpg",name:"Box Fêtes de fin d’année",price:44.90,desc:"Box de fêtes / personne"},
 team:{img:"assets/images/vignettes/box-cohesion-cozywork-vignette.jpg",name:"Box Cohésion",price:34.90,desc:"Box cohésion / personne"},
 relax:{img:"assets/images/vignettes/box-pause-cosy-cozywork-vignette.jpg",name:"Box Pause Cosy",price:29.90,desc:"Box QVCT / personne"}
};
const getCart=()=>{try{return JSON.parse(localStorage.getItem("cozywork-cart")||"[]")}catch(e){return[]}};
const saveCart=(cart)=>{localStorage.setItem("cozywork-cart",JSON.stringify(cart));updateCount()};
function updateCount(){const el=document.getElementById("cart-count");if(!el)return;const n=String(getCart().filter(i=>PRODUCTS[i.id]).length);const changed=el.dataset.init&&el.textContent!==n;el.textContent=n;el.dataset.init="1";if(changed){el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}}
function toast(msg){const old=document.querySelector(".toast");if(old)old.remove();const t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);t.setAttribute("role","status");setTimeout(()=>{t.classList.add("out");t.addEventListener("animationend",()=>t.remove(),{once:true});setTimeout(()=>t.remove(),450)},2600)}
const isSub=id=>id.indexOf("sub-")===0;
const eur=n=>n.toFixed(2).replace(".",",")+" €";
function showCartPopup(){
 const old=document.querySelector('.cart-popup');if(old)old.remove();
 if(!getCart().filter(i=>PRODUCTS[i.id]).length)return;
 const panel=document.createElement('section');panel.className='cart-popup';panel.setAttribute('role','status');panel.setAttribute('aria-live','polite');
 /* lignes du pop-up : les box à la carte ont un sélecteur − / +, les abonnements se règlent dans le panier */
 const rowsHtml=()=>getCart().filter(i=>PRODUCTS[i.id]).map(i=>{const p=PRODUCTS[i.id],sub=isSub(i.id),qty=Math.max(1,Number(i.qty)||1),months=Math.max(1,Number(i.months)||1);
  const thumb=`<span class="cart-popup-thumb">${p.img?`<img src="${p.img}" alt="" width="48" height="48" loading="eager" decoding="async">`:(sub?'✦':'□')}</span>`;
  const info=sub?`<small>${qty} collaborateur${qty>1?'s':''} · ${months} mois</small>`:`<span class="cart-popup-qty" role="group" aria-label="Quantité de ${p.name}"><button type="button" data-popup-dec="${i.id}" aria-label="Retirer une unité de ${p.name}"${qty<=1?' disabled':''}>−</button><output>${qty}</output><button type="button" data-popup-inc="${i.id}" aria-label="Ajouter une unité de ${p.name}">+</button></span>`;
  return `<div class="cart-popup-item">${thumb}<span class="cart-popup-copy"><b>${p.name}</b>${info}</span><b class="cart-popup-price">${eur(p.price*qty)}${sub?'<small> / mois</small>':''}</b></div>`}).join('');
 panel.innerHTML=`<div class="cart-popup-head"><b>Votre panier</b><button type="button" class="cart-popup-close" aria-label="Fermer">×</button></div><div class="cart-popup-list">${rowsHtml()}</div><a class="btn btn-primary full cart-popup-link" href="panier.html">Mon panier <span aria-hidden="true">→</span></a>`;
 document.body.appendChild(panel);panel.querySelector('.cart-popup-close').addEventListener('click',()=>{clearTimeout(panel._timer);panel.remove()});
 const close=()=>{panel.classList.add('is-leaving');setTimeout(()=>panel.remove(),250)};
 const arm=()=>{clearTimeout(panel._timer);panel._timer=setTimeout(close,6000)};
 arm();
 /* le pop-up reste ouvert tant qu'on le survole ou qu'on l'utilise */
 panel.addEventListener('mouseenter',()=>clearTimeout(panel._timer));panel.addEventListener('mouseleave',arm);panel.addEventListener('focusin',()=>clearTimeout(panel._timer));panel.addEventListener('focusout',arm);
 panel.addEventListener('click',e=>{
  const btn=e.target.closest('[data-popup-inc],[data-popup-dec]');if(!btn||btn.disabled)return;
  const id=btn.dataset.popupInc||btn.dataset.popupDec,cart=getCart(),it=cart.find(x=>x.id===id);if(!it||isSub(id))return;
  const q=Math.max(1,Number(it.qty)||1);it.qty=btn.dataset.popupInc?Math.min(999,q+1):Math.max(1,q-1);
  saveCart(cart);panel.querySelector('.cart-popup-list').innerHTML=rowsHtml();
  const focus=panel.querySelector(`[${btn.dataset.popupInc?'data-popup-inc':'data-popup-dec'}="${id}"]`);if(focus&&!focus.disabled)focus.focus();
  if(typeof updateTotals==='function'&&document.getElementById('cart-total-once'))updateTotals();
 });
}
function addItem(id){const p=PRODUCTS[id];if(!p)return;const cart=getCart();const it=cart.find(x=>x.id===id);if(it){if(isSub(id))it.qty=Math.min(250,(Number(it.qty)||1)+1);else it.qty=(Number(it.qty)||1)+1;}else cart.push({id,qty:1,...(isSub(id)?{months:1}:{})});saveCart(cart);showCartPopup()}
const PAGE_OF={"sub-essentiel": "abonnement-essentiel.html", "sub-confort": "abonnement-confort.html", "sub-premium": "abonnement-premium.html", "welcome": "box-welcome.html", "christmas": "box-christmas.html", "team": "box-team-building.html", "relax": "box-relax.html"};
function updateTotals(){
 const cart=getCart();let monthly=0,once=0,term=0;
 cart.forEach(i=>{const p=PRODUCTS[i.id];if(!p)return;const q=Math.max(1,Number(i.qty)||1);if(isSub(i.id)){monthly+=p.price*q;term+=p.price*q*Math.max(1,Math.min(12,Number(i.months)||1));}else once+=p.price*q;});
 setTotal(monthly,"cart-total-monthly");setTotal(once,"cart-total-once");setTotal(term,"cart-total-term");
}
function renderCart(){
 const holder=document.getElementById("cart-items");if(!holder)return;
 const first=!holder.dataset.r;holder.dataset.r="1";holder.classList.toggle("enter",first);
 const cart=getCart().filter(i=>PRODUCTS[i.id]);
 if(!cart.length){holder.innerHTML='<div class="empty-cart"><h3>Votre panier est encore tout doux.</h3><p>Ajoutez une box ou une formule pour commencer votre sélection.</p><a class="btn btn-primary" href="catalogue.html">Découvrir les box '+ICONS.up+'</a></div>';updateTotals();return}
 holder.innerHTML=cart.map(item=>{
  const p=PRODUCTS[item.id],sub=isSub(item.id),qty=Math.max(1,Math.min(sub?250:9999,Number(item.qty)||1)),months=Math.max(1,Math.min(12,Number(item.months)||1));
  if(sub){item.qty=qty;item.months=months;}
  const monthly=p.price*qty,term=monthly*months;
  return `<article class="cart-row ${sub?'cart-row-subscription':'cart-row-once'}">
   <div class="cart-product">${p.img?`<a class="cart-thumb" href="${PAGE_OF[item.id]}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" width="80" height="80" decoding="async"></a>`:""}<div class="cart-product-copy"><h3><a href="${PAGE_OF[item.id]}">${p.name}</a></h3><p>${eur(p.price)} HT ${sub?"par collaborateur / mois":"par collaborateur · paiement unique"}</p></div></div>
   ${sub?`<div class="subscription-controls">
    <label class="range-control"><span class="range-heading">Nombre de collaborateurs</span><span class="range-input-line"><input class="range-number" type="number" min="1" max="250" step="1" inputmode="numeric" value="${qty}" data-qty-value="${item.id}" aria-label="Saisir le nombre de collaborateurs pour ${p.name}"><span class="range-unit">personnes</span></span><input type="range" min="1" max="250" step="1" value="${qty}" data-sub-qty="${item.id}" aria-label="Ajuster le nombre de collaborateurs pour ${p.name}"><span class="range-limits"><span>1</span><span>250</span></span></label>
    <label class="range-control"><span class="range-heading">Durée de l’abonnement</span><span class="range-input-line"><input class="range-number range-number-months" type="number" min="1" max="12" step="1" inputmode="numeric" value="${months}" data-month-value="${item.id}" aria-label="Saisir la durée en mois pour ${p.name}"><span class="range-unit">mois</span></span><input type="range" min="1" max="12" step="1" value="${months}" data-months="${item.id}" aria-label="Ajuster la durée de l’abonnement ${p.name}"><span class="range-limits"><span>1 mois</span><span>12 mois</span></span></label>
   </div><div class="subscription-prices"><b data-monthly-total="${item.id}">${eur(monthly)}<small>HT / mois</small></b><span data-term-total="${item.id}">${eur(term)} HT au total sur ${months} mois</span></div>`:
   `<div class="qty" role="group" aria-label="Quantité de collaborateurs : ${p.name}"><button type="button" data-dec="${item.id}" aria-label="Retirer une quantité">−</button><input type="number" min="1" max="9999" inputmode="numeric" value="${qty}" data-qty="${item.id}" aria-label="Quantité"><button type="button" data-inc="${item.id}" aria-label="Ajouter une quantité">+</button></div><b class="row-total" data-total="${item.id}">${eur(p.price*qty)}<small>HT</small></b>`}
   <button class="remove-item" data-remove="${item.id}">Retirer</button></article>`;
 }).join("");
 const updateSubscription=(id,field,value)=>{
  const cartNow=getCart(),it=cartNow.find(x=>x.id===id);if(!it)return;
  it.qty=Math.max(1,Math.min(250,Math.round(Number(it.qty)||1)));it.months=Math.max(1,Math.min(12,Math.round(Number(it.months)||1)));
  if(field==="qty")it.qty=Math.max(1,Math.min(250,Math.round(Number(value)||1)));
  if(field==="months")it.months=Math.max(1,Math.min(12,Math.round(Number(value)||1)));
  saveCart(cartNow);
  const p=PRODUCTS[id],monthly=p.price*it.qty,term=monthly*it.months;
  const q=holder.querySelector(`[data-qty-value="${id}"]`),m=holder.querySelector(`[data-month-value="${id}"]`),qr=holder.querySelector(`[data-sub-qty="${id}"]`),mr=holder.querySelector(`[data-months="${id}"]`),mt=holder.querySelector(`[data-monthly-total="${id}"]`),tt=holder.querySelector(`[data-term-total="${id}"]`);
  if(q)q.value=it.qty;if(m)m.value=it.months;if(qr)qr.value=it.qty;if(mr)mr.value=it.months;
  if(mt)mt.innerHTML=`${eur(monthly)}<small>HT / mois</small>`;
  if(tt)tt.textContent=`${eur(term)} HT au total sur ${it.months} mois`;
  updateTotals();
 };
 holder.querySelectorAll('[data-sub-qty]').forEach(input=>input.addEventListener('input',()=>updateSubscription(input.dataset.subQty,'qty',input.value)));
 holder.querySelectorAll('[data-months]').forEach(input=>input.addEventListener('input',()=>updateSubscription(input.dataset.months,'months',input.value)));
 holder.querySelectorAll('[data-qty-value]').forEach(input=>input.addEventListener('change',()=>{updateSubscription(input.dataset.qtyValue,'qty',input.value);input.value=Math.max(1,Math.min(250,Math.round(Number(input.value)||1)))}));
 holder.querySelectorAll('[data-month-value]').forEach(input=>input.addEventListener('change',()=>{updateSubscription(input.dataset.monthValue,'months',input.value);input.value=Math.max(1,Math.min(12,Math.round(Number(input.value)||1)))}));
 const qtyOf=id=>(getCart().find(x=>x.id===id)||{qty:1}).qty;
 const setQty=(id,q)=>{q=Math.max(1,Math.min(9999,Math.round(q)||1));const c=getCart(),it=c.find(x=>x.id===id);if(!it)return;it.qty=q;saveCart(c);const inp=holder.querySelector(`[data-qty="${id}"]`);if(inp&&Number(inp.value)!==q&&document.activeElement!==inp)inp.value=q;const t=holder.querySelector(`[data-total="${id}"]`);if(t)t.firstChild.textContent=eur(PRODUCTS[id].price*q);updateTotals()};
 holder.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click',()=>setQty(b.dataset.inc,qtyOf(b.dataset.inc)+1)));
 holder.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click',()=>setQty(b.dataset.dec,qtyOf(b.dataset.dec)-1)));
 holder.querySelectorAll('[data-qty]').forEach(i=>{i.addEventListener('input',()=>{if(i.value!=="")setQty(i.dataset.qty,parseInt(i.value,10))});i.addEventListener('change',()=>{i.value=Math.max(1,parseInt(i.value,10)||1);setQty(i.dataset.qty,parseInt(i.value,10))})});
 holder.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{const row=b.closest('.cart-row');const done=()=>{saveCart(getCart().filter(x=>x.id!==b.dataset.remove));renderCart()};if(row&&!reduced){row.classList.add('leaving');setTimeout(done,300)}else done()}));
 saveCart(cart);updateTotals();
}

function shell(){const header=document.getElementById("header-slot");if(header)header.innerHTML=`<header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html"><span class="brand-mark">c.</span><span>cozywork<span class="brand-dot">.</span></span></a><button class="menu-toggle" aria-label="Ouvrir le menu" aria-expanded="false">${ICONS.menu}</button><nav class="main-nav"><a href="concept.html">Notre concept</a><a href="qui-sommes-nous.html">Qui sommes-nous ?</a><a href="index.html#abonnements">Abonnements</a><a href="catalogue.html">Box à la carte</a><a href="engagements.html">Nos engagements</a></nav><div class="nav-actions"><a class="text-link" href="contact.html">Parlons de votre projet</a><a class="cart-link" href="panier.html">Panier <span id="cart-count" class="cart-count">0</span></a></div></div></header>`;
const footer=document.getElementById("footer-slot");if(footer)footer.innerHTML=`<footer class="site-footer"><div class="container footer-grid"><div><a class="brand footer-brand" href="index.html"><span class="brand-mark">c.</span><span>cozywork<span class="brand-dot">.</span></span></a><p>Le bien-être au cœur du collectif.<br>Des attentions qui rapprochent les équipes.</p></div><div><b>Découvrir</b><a href="concept.html">Notre concept</a><a href="qui-sommes-nous.html">Qui sommes-nous ?</a><a href="catalogue.html">Les box à la carte</a><a href="index.html#abonnements">Les abonnements</a></div><div><b>Besoin d'aide ?</b><a href="contact.html">Contact & devis</a><a href="faq.html">FAQ</a><a href="personnaliser.html">Personnaliser ma box</a></div><div><b>Informations</b><a href="mentions-legales.html">Mentions légales</a><a href="confidentialite.html">Confidentialité</a></div></div><div class="container footer-bottom"><span>© 2026 COZYWORK</span><span>Imaginé avec attention <span class="ico">${ICONS.heart}</span></span></div></footer>`;
}
/* Renseigner ici l'URL d'un service de formulaires (ex. https://formspree.io/f/xxxx).
   Tant que la valeur est vide, le site ouvre la messagerie du visiteur (mailto). */
const FORM_ENDPOINT="";
function formStatus(form,msg,ok){let s=form.querySelector(".form-status");if(!s){s=document.createElement("p");s.setAttribute("role","status");s.setAttribute("aria-live","polite");form.appendChild(s)}s.className="form-status "+(ok?"ok":"err");s.textContent=msg}
function submitForm(form,subject,fields,bodyText,after){
 if(!FORM_ENDPOINT){location.href=`mailto:bonjour@cozywork.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;formStatus(form,"Votre messagerie s'ouvre avec votre demande prête à envoyer. Si rien ne s'ouvre, écrivez-nous à bonjour@cozywork.fr.",true);return}
 const btn=form.querySelector("[type=submit]");btn.disabled=true;
 fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.assign({_subject:subject},fields))})
  .then(r=>{if(!r.ok)throw new Error("http");form.reset();if(after)after();formStatus(form,"Merci ! Votre demande est bien envoyée, nous revenons vers vous.",true)})
  .catch(()=>formStatus(form,"L'envoi a échoué. Réessayez, ou écrivez-nous à bonjour@cozywork.fr.",false))
  .finally(()=>{btn.disabled=false});
}
function updateEstimate(){
 const f=document.getElementById("custom-form"),out=document.getElementById("est-value");if(!f||!out)return;
 const n=Math.max(1,parseInt(f.people.value,10)||1);
 const r={"Moins de 25 €":[null,25],"25 à 40 €":[25,40],"40 à 55 €":[40,55],"Plus de 55 €":[55,null]}[f.budget.value];if(!r){out.textContent="—";return}
 const fmt=v=>Math.round(v).toLocaleString("fr-FR")+" €";
 out.textContent=r[0]==null?"jusqu'à "+fmt(n*r[1]):r[1]==null?"à partir de "+fmt(n*r[0]):fmt(n*r[0])+" à "+fmt(n*r[1]);
 const note=document.getElementById("est-note");if(note)note.textContent=n+" collaborateur"+(n>1?"s":"")+" · HT, hors livraison, à confirmer sur devis";
}
function wireForms(){
 const cf=document.getElementById("contact-form");
 if(cf){
  const ta=cf.querySelector("textarea"),cart=getCart().filter(i=>PRODUCTS[i.id]);
  const sp=simParams();
  if(ta&&!ta.value&&sp){ta.value=simSummary(sp)+"\n\nPrécisions : ";const sel=cf.querySelector('select[name="subject"]');if(sel&&new URLSearchParams(location.search).get("rappel"))sel.value="Être rappelé(e)"}
  if(ta&&!ta.value&&cart.length)ta.value="Ma sélection :\n"+cart.map(i=>"- "+PRODUCTS[i.id].name+" × "+i.qty+" collaborateurs").join("\n")+"\n\nPrécisions : ";
  cf.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(cf));const body=`Nom : ${d.name}\nEntreprise : ${d.company}\nEmail : ${d.email}\nTéléphone : ${d.phone||"Non renseigné"}\nCréneau de rappel : ${d.slot||"Peu importe"}\nSujet : ${d.subject}\n\nMessage :\n${d.message}`;submitForm(cf,"COZYWORK — "+d.subject,d,body)});
 }
 const pf=document.getElementById("custom-form");
 if(pf){
  updateEstimate();pf.addEventListener("input",updateEstimate);pf.addEventListener("change",updateEstimate);
  pf.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(pf));const body=`Entreprise : ${d.company}\nCollaborateurs : ${d.people}\nBudget : ${d.budget}\nOccasion : ${d.occasion}\nLivraison : ${d.delivery}\nPrécisions : ${d.details||"Non renseigné"}`;submitForm(pf,"COZYWORK — Projet de box personnalisée",d,body,updateEstimate)});
 }
}

function wireOrderRequest(){
 const form=document.getElementById("order-request-form");if(!form)return;
 const wrap=document.getElementById("order-request-wrap"),open=document.getElementById("open-order-request");
 const refresh=()=>{const has=getCart().some(i=>PRODUCTS[i.id]);if(wrap)wrap.hidden=!has;if(open)open.setAttribute("aria-disabled",has?"false":"true")};
 if(open)open.addEventListener("click",e=>{if(!getCart().some(i=>PRODUCTS[i.id])){e.preventDefault();toast("Ajoutez d’abord une offre à votre panier.");return}if(wrap)wrap.hidden=false});
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const items=getCart().filter(i=>PRODUCTS[i.id]);
  if(!items.length){const st=document.getElementById("order-request-status");if(st)st.textContent="Votre panier est vide. Ajoutez une offre avant de continuer.";return}
  if(!form.reportValidity())return;
  const d=Object.fromEntries(new FormData(form));
  const lines=items.map(i=>`${PRODUCTS[i.id].name} × ${i.qty}`);
  let total=0;items.forEach(i=>total+=PRODUCTS[i.id].price*i.qty);
  form.innerHTML=`<div class="form-success" role="status"><h3>Paiement de test effectué</h3><p>Le parcours de paiement a été validé. Aucun débit bancaire n’a été réalisé et aucune commande réelle n’a été transmise.</p><p><strong>Entreprise :</strong> ${String(d.company).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}</p><p><strong>Sélection :</strong> ${lines.map(x=>x.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))).join(" · ")}</p><p><strong>Total affiché :</strong> ${eur(total)} HT</p><p>Pour effectuer une commande et un règlement réels, contactez COZYWORK à <a href="mailto:bonjour@cozywork.fr">bonjour@cozywork.fr</a>.</p><a class="btn btn-primary full" href="catalogue.html">Retourner au catalogue</a></div>`;
 });
 refresh();
}

document.addEventListener("DOMContentLoaded",()=>{shell();updateCount();renderCart();document.querySelectorAll(".add-to-cart").forEach(b=>b.addEventListener("click",()=>{addItem(b.dataset.id);addFeedback(b)}));wireForms();wireOrderRequest();const toggle=document.querySelector(".menu-toggle");if(toggle)toggle.addEventListener("click",()=>{const nav=document.querySelector(".main-nav");nav.classList.toggle("open");toggle.setAttribute("aria-expanded",nav.classList.contains("open")?"true":"false")})});

/* =====================================================
   COZYWORK — animations & micro-interactions
   (ajouté à la fin de app.js)
   ===================================================== */
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Total du panier : le montant « roule » vers sa nouvelle valeur */
function setTotal(v,id){
 const el=document.getElementById(id||"cart-total");if(!el)return;
 const fmt=n=>n.toFixed(2).replace(".",",")+" €";
 const from=parseFloat(el.textContent.replace(",","."))||0;
 if(reduced||from===v){el.textContent=fmt(v);return}
 const t0=performance.now(),d=550;cancelAnimationFrame(el._raf);
 const step=t=>{const p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=fmt(from+(v-from)*e);if(p<1)el._raf=requestAnimationFrame(step)};
 el._raf=requestAnimationFrame(step);
}

/* Ajout au panier : le bouton confirme, une pastille vole jusqu'au panier */
function flyToCart(from){
 const to=document.querySelector(".cart-link");if(!to||reduced)return;
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
 const dot=document.createElement("span");dot.className="fly-dot";document.body.appendChild(dot);
 const sx=a.left+a.width/2-9,sy=a.top+a.height/2-9,ex=b.left+b.width/2-9,ey=b.top+b.height/2-9;
 const anim=dot.animate([
  {transform:`translate(${sx}px,${sy}px) scale(1)`,opacity:1},
  {transform:`translate(${(sx+ex)/2}px,${Math.min(sy,ey)-70}px) scale(1.25)`,opacity:1,offset:.5},
  {transform:`translate(${ex}px,${ey}px) scale(.3)`,opacity:.5}
 ],{duration:700,easing:"cubic-bezier(.5,0,.3,1)"});
 anim.onfinish=()=>{dot.remove();to.classList.add("pulse");setTimeout(()=>to.classList.remove("pulse"),750)};
}
function addFeedback(btn){
 if(!btn.dataset.label)btn.dataset.label=btn.innerHTML;
 btn.classList.add("is-added");btn.innerHTML="Ajouté "+ICONS.check;
 clearTimeout(btn._t);
 btn._t=setTimeout(()=>{btn.classList.remove("is-added");btn.innerHTML=btn.dataset.label},1400);
 flyToCart(btn);
}

/* Titres : chaque mot entre l'un après l'autre */
function splitWords(root){
 let i=0;
 const walk=node=>{
  [...node.childNodes].forEach(n=>{
   if(n.nodeType===3){
    const frag=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(p=>{
     if(!p)return;
     if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(" "));return}
     const w=document.createElement("span");w.className="w";w.textContent=p;w.style.setProperty("--i",i++);frag.appendChild(w);
    });
    n.replaceWith(frag);
   }else if(n.nodeType===1&&n.tagName!=="BR")walk(n);
  });
 };
 walk(root);root.classList.add("split");
}

document.addEventListener("DOMContentLoaded",()=>{
 const header=document.querySelector(".site-header");
 const heroImg=document.querySelector(".hero-image");

 /* Barre de progression + header compact + léger parallaxe du visuel */
 const bar=document.createElement("div");bar.className="scroll-progress";document.body.appendChild(bar);
 let ticking=false;
 const onScroll=()=>{
  if(ticking)return;ticking=true;
  requestAnimationFrame(()=>{
   const y=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight;
   bar.style.transform=`scaleX(${max>0?Math.min(y/max,1):0})`;
   if(header)header.classList.toggle("scrolled",y>12);
   if(heroImg&&!reduced&&y<900)heroImg.style.setProperty("--py",Math.min(y*.07,48)+"px");
   ticking=false;
  });
 };
 window.addEventListener("scroll",onScroll,{passive:true});onScroll();

 {
  /* Ouverture des titres */
  document.querySelectorAll(".hero h1,.page-hero h1").forEach(splitWords);

  /* Apparition au scroll, en cascade au sein d'une même grille */
  if("IntersectionObserver" in window){
   const sel=[".section-heading",".intro-grid>div",".feature-card",".price-card",".occasion-card",".commitment-image",".commitment-copy",".commitment-points>div",".cta-inner>div",".catalogue-intro",".product-card",".faq-list details",".form-card",".config-aside",".contact-grid>div:first-child",".narrow-copy>h2",".cart-summary",".related-card",".product-detail>div",".product-summary",".sim-form",".sim-result",".testimonial-card",".value-card",".about-card"].join(",");
   const io=new IntersectionObserver(entries=>entries.forEach(en=>{
    if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}
   }),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
   const counts=new Map();
   document.querySelectorAll(sel).forEach(el=>{
    const p=el.parentElement,n=counts.get(p)||0;counts.set(p,n+1);
    el.style.setProperty("--d",(n%3)*90+"ms");
    el.classList.add("rv");io.observe(el);
   });
  }
 }

 /* Fondu de sortie quand on change de page */
 document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]");
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==="_blank"||a.hasAttribute("download")||reduced)return;
  const u=new URL(a.href,location.href);
  if(u.protocol!==location.protocol||u.origin!==location.origin)return;
  if(u.pathname===location.pathname&&(u.hash||u.search===location.search))return;
  e.preventDefault();
  document.body.classList.add("leaving");
  setTimeout(()=>{location.href=u.href},140);
 });
 window.addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving")});
});

/* Bouton « Demander un devis » fixe sur mobile */
document.addEventListener("DOMContentLoaded",()=>{
 if(/contact\.html$|panier\.html$|personnaliser\.html$/.test(location.pathname))return;
 const a=document.createElement("a");a.className="sticky-cta";a.href="contact.html";a.textContent="Demander un devis";document.body.appendChild(a);
});


/* =====================================================
   COZYWORK — simulateur de budget (v3)
   Les tarifs sont lus dans PRODUCTS : une seule source de vérité
   avec le panier, les cartes d'abonnement et le récapitulatif.
   ===================================================== */
const URSSAF_CAP=200; /* plafond 2026 : 5 % du PMSS (4 005 €) par salarié et par événement */
function wireSimulator(){
 const f=document.getElementById("sim-form");if(!f)return;
 const $=id=>document.getElementById(id);
 const qN=$("sim-qty"),qR=$("sim-qty-range"),mN=$("sim-months"),mR=$("sim-months-range");
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,Math.round(Number(v))||a));
 /* calcul en centimes pour éviter les erreurs d'arrondi */
 const fmt=c=>(c/100).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
 f.querySelectorAll("[data-sim-price]").forEach(el=>{const p=PRODUCTS[el.dataset.simPrice];if(p)el.textContent=eur(p.price)+" HT / personne / mois"});
 const current=()=>{const r=f.querySelector('input[name="sim-plan"]:checked');return{id:r?r.value:"sub-confort",qty:clamp(qN.value,1,250),months:clamp(mN.value,1,12)}};
 const update=()=>{
  const s=current(),p=PRODUCTS[s.id],unit=Math.round(p.price*100),monthly=unit*s.qty,total=monthly*s.months;
  $("sim-plan-name").textContent=p.name.replace("Abonnement ","");
  $("sim-unit").textContent=fmt(unit);
  $("sim-people").textContent=s.qty+" collaborateur"+(s.qty>1?"s":"");
  $("sim-duration").textContent=s.months+" mois";
  $("sim-monthly").textContent=fmt(monthly);
  $("sim-total").textContent=fmt(total);
  /* repère URSSAF 2026 : 200 € par salarié et par événement (5 % du plafond mensuel de la Sécurité sociale) */
  const cap=URSSAF_CAP*100,pct=Math.min(100,Math.round(unit/cap*100)),over=unit>cap,box=$("sim-urssaf");
  if(box){$("sim-urssaf-fill").style.width=Math.max(pct,2)+"%";box.classList.toggle("is-over",over);$("sim-urssaf-badge").textContent=over?"Au-dessus du plafond":"Sous le plafond";$("sim-urssaf-text").textContent=fmt(unit)+" HT par salarié et par box, soit "+pct+" % du plafond de "+URSSAF_CAP+" € par salarié et par événement."}
  const qs="f="+s.id+"&q="+s.qty+"&m="+s.months;
  [["sim-estimate","estimation.html?"+qs],["sim-quote","contact.html?"+qs],["sim-callback","contact.html?"+qs+"&rappel=1"]].forEach(([id,href])=>{const a=$(id);if(a)a.setAttribute("href",href)});
 };
 const link=(num,rng,min,max)=>{
  rng.addEventListener("input",()=>{num.value=rng.value;update()});
  num.addEventListener("input",()=>{if(num.value==="")return;rng.value=clamp(num.value,min,max);update()});
  num.addEventListener("change",()=>{num.value=clamp(num.value,min,max);rng.value=num.value;update()});
 };
 link(qN,qR,1,250);link(mN,mR,1,12);
 f.addEventListener("change",e=>{if(e.target.name==="sim-plan")update()});
 f.addEventListener("submit",e=>e.preventDefault());
 const add=$("sim-add");
 if(add)add.addEventListener("click",()=>{
  const s=current(),cart=getCart().filter(i=>i.id!==s.id);
  cart.push({id:s.id,qty:s.qty,months:s.months});
  saveCart(cart);showCartPopup();addFeedback(add);
 });
 update();
}
document.addEventListener("DOMContentLoaded",wireSimulator);


/* =====================================================
   Estimation de budget (estimation.html) + préremplissage du contact
   ===================================================== */
const PLAN_INFO={
 "sub-confort":["5 produits : gourmand, bien-être et un objet durable","Une activité de cohésion de 20 à 30 minutes","Une carte « producteur » : d’où viennent les produits","Un atelier guidé par QR code, ou un bon pour une activité locale","Un mini-bilan pour le RH : retour de l’équipe et box suivante suggérée"],
 "sub-essentiel":["3 produits : gourmand, bien-être et un objet durable","Une activité de cohésion de 10 à 20 minutes","Une carte « producteur » : d’où viennent les produits"],
 "sub-premium":["6 produits locaux, selon le thème du mois","Une activité de 10 à 30 minutes","Une carte « producteur » : d’où viennent les produits","Un atelier guidé par QR code, ou un bon pour une activité locale","Un mini-bilan pour le RH : retour de l’équipe et box suivante suggérée"]
};
const moneyC=c=>(c/100).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
function simParams(){
 const q=new URLSearchParams(location.search),id=q.get("f");if(!PLAN_INFO[id]||!PRODUCTS[id])return null;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,Math.round(Number(v))||a));
 return{id,qty:cl(q.get("q"),1,250),months:cl(q.get("m"),1,12)};
}
function simSummary(s){
 const unit=Math.round(PRODUCTS[s.id].price*100),m=unit*s.qty;
 return "Simulation de budget :\n- Formule : "+PRODUCTS[s.id].name+"\n- "+s.qty+" collaborateur"+(s.qty>1?"s":"")+" · "+s.months+" mois\n- "+moneyC(m)+" HT / mois · total "+moneyC(m*s.months)+" HT (estimation indicative)";
}
function wireEstimate(){
 const root=document.getElementById("estimate");if(!root)return;
 const s=simParams(),$=id=>document.getElementById(id);
 if(!s){$("estimate-empty").hidden=false;return}
 const unit=Math.round(PRODUCTS[s.id].price*100),monthly=unit*s.qty,total=monthly*s.months,qs="f="+s.id+"&q="+s.qty+"&m="+s.months;
 $("est-date").textContent=new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
 $("est-title").textContent=PRODUCTS[s.id].name;
 $("est-unit").textContent=moneyC(unit)+" HT";
 $("est-people").textContent=s.qty+" collaborateur"+(s.qty>1?"s":"");
 $("est-duration").textContent=s.months+" mois";
 $("est-monthly").textContent=moneyC(monthly)+" HT";
 $("est-total").textContent=moneyC(total)+" HT";
 $("est-list").innerHTML=PLAN_INFO[s.id].map(x=>"<li>"+x+"</li>").join("");
 $("est-urssaf").textContent="Repère : en 2026, le plafond URSSAF pour les cadeaux remis à l’occasion d’un événement reconnu est de "+URSSAF_CAP+" € par salarié et par événement (5 % du plafond mensuel de la Sécurité sociale). Le prix d’une box ici ("+moneyC(unit)+" HT) en représente "+Math.round(unit/(URSSAF_CAP*100)*100)+" %. À valider avec votre expert-comptable.";
 $("est-quote").setAttribute("href","contact.html?"+qs);
 const body=simSummary(s)+"\n\nEstimation indicative, hors taxes et hors livraison, établie sur cozywork.fr.";
 $("est-mail").setAttribute("href","mailto:?subject="+encodeURIComponent("Estimation de budget COZYWORK")+"&body="+encodeURIComponent(body));
 $("est-print").addEventListener("click",()=>window.print());
 root.hidden=false;$("estimate-actions").hidden=false;
}
document.addEventListener("DOMContentLoaded",wireEstimate);


/* =====================================================
   Fiche produit : favoris (mémorisés dans le navigateur) et partage
   ===================================================== */
function flashMessage(text){
 const old=document.querySelector(".flash-msg");if(old)old.remove();
 const el=document.createElement("div");el.className="flash-msg";el.setAttribute("role","status");el.textContent=text;document.body.appendChild(el);
 requestAnimationFrame(()=>el.classList.add("is-in"));setTimeout(()=>{el.classList.remove("is-in");setTimeout(()=>el.remove(),300)},2200);
}
const FAV_KEY="cozywork-favs";
function getFavs(){try{const v=JSON.parse(localStorage.getItem(FAV_KEY));return Array.isArray(v)?v:[]}catch(e){return[]}}
function setFavs(a){try{localStorage.setItem(FAV_KEY,JSON.stringify(a))}catch(e){}}
function wireProductTools(){
 const fav=document.querySelector("[data-fav]");
 if(fav){
  const id=fav.dataset.fav,label=fav.querySelector(".fav-label");
  const paint=()=>{const on=getFavs().includes(id);fav.setAttribute("aria-pressed",on?"true":"false");if(label)label.textContent=on?"Dans vos favoris":"Ajouter aux favoris"};
  paint();
  fav.addEventListener("click",()=>{const a=getFavs(),on=a.includes(id);setFavs(on?a.filter(x=>x!==id):a.concat(id));paint();flashMessage(on?"Retiré de vos favoris":"Ajouté à vos favoris")});
 }
 const shares=document.querySelectorAll("[data-share]");
 if(shares.length){
  const canon=(document.querySelector('link[rel="canonical"]')||{}).href||location.href;
  const url=/^https?:/.test(location.href)?location.href.split("#")[0]:canon;
  const title=document.querySelector("h1")?document.querySelector("h1").firstChild.textContent.trim():document.title;
  shares.forEach(el=>{
   const kind=el.dataset.share;
   if(kind==="linkedin")el.href="https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(url);
   if(kind==="mail")el.href="mailto:?subject="+encodeURIComponent(title+" | COZYWORK")+"&body="+encodeURIComponent("Je vous partage cette fiche COZYWORK : "+url);
   if(kind==="copy")el.addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(url)}catch(e){const ta=document.createElement("textarea");ta.value=url;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(_){}ta.remove()}
    flashMessage("Lien copié");
   });
  });
 }
 /* catalogue : coeur sur les box déjà mises en favoris */
 const favs=getFavs();
 document.querySelectorAll(".product-card .add-to-cart[data-id]").forEach(b=>{if(favs.includes(b.dataset.id)){const card=b.closest(".product-card");if(card&&!card.querySelector(".fav-badge")){const s=document.createElement("span");s.className="fav-badge";s.title="Dans vos favoris";s.setAttribute("aria-label","Dans vos favoris");s.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';card.appendChild(s)}}});
}
document.addEventListener("DOMContentLoaded",wireProductTools);

/* === TRACKING GA4 / GOOGLE ADS (COZYWORK) === */
(function () {
  function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    } else {
      console.log('[Tracking dev]', eventName, params);
    }
  }

  // 1. Soumission d'un formulaire (Contact / Personnaliser ma box)
  document.addEventListener('submit', function (e) {
    const form = e.target;
    if (!form || !form.matches('form')) return;

    const page = window.location.pathname;
    if (page.includes('contact.html') || page.includes('personnaliser.html')) {
      trackEvent('generate_lead', {
        form_page: page,
        currency: 'EUR'
      });
    } else if (page.includes('commande.html')) {
      trackEvent('purchase', {
        transaction_id: 'CMD-' + Date.now(),
        currency: 'EUR'
      });
    }
  });

  // 2. Clic sur un bouton d'ajout au panier ou de simulation
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button, a');
    if (!btn) return;

    const text = (btn.textContent || '').trim().toLowerCase();

    if (text.includes('ajouter au panier')) {
      trackEvent('add_to_cart', {
        item_label: document.title.split('|')[0].trim(),
        currency: 'EUR'
      });
    } else if (text.includes('simuler') || text.includes('estimation en pdf') || text.includes('télécharger')) {
      trackEvent('calculate_budget', {
        cta_text: btn.textContent.trim(),
        page: window.location.pathname
      });
    } else if (btn.getAttribute('href') === 'commande.html' || text.includes('commander')) {
      trackEvent('begin_checkout', {
        currency: 'EUR'
      });
    }
  });
})();
