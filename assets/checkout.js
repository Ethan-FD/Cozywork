(function(){
"use strict";
const PRODUCTS={
 "sub-essentiel":{name:"Abonnement Essentiel",price:19.90,monthly:true},"sub-confort":{name:"Abonnement Confort",price:40.00,monthly:true},"sub-premium":{name:"Abonnement Premium",price:60.00,monthly:true},
 welcome:{name:"Box Bienvenue",price:39.90},christmas:{name:"Box Fêtes de fin d’année",price:44.90},team:{name:"Box Cohésion",price:34.90},relax:{name:"Box Pause Cosy",price:29.90}
};
const readCart=()=>{try{return JSON.parse(localStorage.getItem("cozywork-cart")||"[]")}catch(e){return[]}};
const euro=n=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function init(){
 const form=document.getElementById("checkout-form");if(!form)return;
 const cart=readCart().filter(x=>PRODUCTS[x.id]);const items=document.getElementById("checkout-items"),totalEl=document.getElementById("checkout-total");
 if(!cart.length){items.innerHTML='<p>Votre panier est vide. <a href="catalogue.html">Découvrir les box</a>.</p>';totalEl.textContent=euro(0);form.querySelector('button[type="submit"]').disabled=true;return}
 let monthly=0,once=0,term=0;
 items.innerHTML=cart.map(item=>{const p=PRODUCTS[item.id],q=Math.max(1,Math.min(p.monthly?250:9999,Number(item.qty)||1));if(p.monthly){const months=Math.max(1,Math.min(12,Number(item.months)||1)),m=p.price*q,t=m*months;monthly+=m;term+=t;return `<div class="checkout-item"><span>${escapeHtml(p.name)}<small style="display:block;color:var(--muted)">${q} collaborateurs · ${months} mois · ${euro(m)} HT / mois</small><small style="display:block;color:var(--muted)">Coût sur la durée : ${euro(t)} HT</small></span><strong>${euro(m)}<small style="display:block;color:var(--muted)">/ mois</small></strong></div>`}const sum=p.price*q;once+=sum;return `<div class="checkout-item"><span>${escapeHtml(p.name)} × ${q}<small style="display:block;color:var(--muted)">Box ponctuelle · paiement unique</small></span><strong>${euro(sum)}</strong></div>`}).join("");
 const total=term+once;totalEl.textContent=euro(total);
 const breakdown=document.createElement('div');breakdown.className='checkout-breakdown';breakdown.innerHTML=`<div><span>Abonnements / mois</span><b>${euro(monthly)}</b></div><div><span>Abonnements sur la durée</span><b>${euro(term)}</b></div><div><span>Box ponctuelles</span><b>${euro(once)}</b></div>`;items.appendChild(breakdown);
 const different=document.getElementById("different-delivery"),delivery=document.getElementById("different-delivery-fields"),deliveryInput=document.getElementById("delivery-address");
 different.addEventListener("change",()=>{delivery.hidden=!different.checked;deliveryInput.required=different.checked;if(!different.checked)deliveryInput.value=""});
 const dateInput=document.getElementById("delivery-date");
 if(dateInput){const d=new Date();d.setDate(d.getDate()+1);dateInput.min=d.toISOString().slice(0,10)}
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const status=document.getElementById("checkout-status");status.textContent="";
  if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form));
  if(!/^\d{14}$/.test(String(data.siret||"").replace(/\s/g,""))){status.textContent="Le numéro SIRET doit comporter 14 chiffres.";document.getElementById("siret").focus();return}
  const tva=total*0.20,ttc=total+tva;
  const orderRef="CW-"+new Date().getFullYear()+"-"+Math.floor(100000+Math.random()*900000);
  const linesHtml=cart.map(item=>{const p=PRODUCTS[item.id],q=Math.max(1,Number(item.qty)||1),months=Math.max(1,Number(item.months)||1);
   return p.monthly?`<li><strong>${escapeHtml(p.name)}</strong> — ${q} collaborateurs × ${months} mois : <b>${euro(p.price*q*months)} HT</b></li>`:`<li><strong>${escapeHtml(p.name)}</strong> × ${q} : <b>${euro(p.price*q)} HT</b></li>`}).join("");
  const when=data.deliveryDate?new Date(data.deliveryDate).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"";
  try{localStorage.removeItem("cozywork-cart")}catch(err){}
  const countEl=document.getElementById("cart-count");if(countEl)countEl.textContent="0";
  const card=form.closest(".checkout-card")||form.parentElement;
  card.innerHTML=`<div class="checkout-success" role="status" aria-live="polite">
   <span class="eyebrow">COMMANDE VALIDÉE</span>
   <h2>Commande enregistrée sous la référence ${orderRef}</h2>
   <p>Merci <strong>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</strong> (${escapeHtml(data.role)}). Votre dossier a bien été pris en compte.</p>
   <dl class="order-details">
    <div><dt>Entreprise</dt><dd>${escapeHtml(data.company)} · SIRET ${escapeHtml(data.siret)}</dd></div>
    ${data.vat?`<div><dt>TVA intracommunautaire</dt><dd>${escapeHtml(data.vat)}</dd></div>`:""}
    ${data.poNumber?`<div><dt>Bon de commande (PO)</dt><dd>${escapeHtml(data.poNumber)}</dd></div>`:""}
    <div><dt>Adresse de livraison</dt><dd>${escapeHtml(data.differentDelivery?data.deliveryAddress:data.companyAddress)}</dd></div>
    <div><dt>Livraison souhaitée</dt><dd>${escapeHtml(when)}</dd></div>
    <div><dt>Mode de règlement</dt><dd>${escapeHtml(data.paymentMethod)}</dd></div>
   </dl>
   <ul class="order-lines">${linesHtml}</ul>
   <p class="order-totals"><span>Total HT <b>${euro(total)}</b></span><span>TVA indicative (20 %) <b>${euro(tva)}</b></span><span>Total TTC <b>${euro(ttc)}</b></span></p>
   <p class="field-hint">Montants indicatifs : la TVA applicable et les frais de livraison sont confirmés sur facture.</p>
   <div class="order-actions no-print"><button type="button" class="btn btn-primary" data-print>Imprimer le bon de commande</button><a class="btn btn-ghost" href="index.html">Retour à l’accueil</a></div>
  </div>`;
  card.querySelector("[data-print]").addEventListener("click",()=>window.print());
  window.scrollTo({top:0,behavior:"smooth"});
 });
}
document.addEventListener("DOMContentLoaded",init);
})();