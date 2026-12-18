// Builds poster (760x1080) and card (960x540) HTML for the idea visuals.
// Render each with Edge headless (see render.ps1).
const fs = require('fs'), path = require('path');
const D = __dirname;
const pattern = `<svg class="pat" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><defs><pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse"><rect x="15.4" y="15.4" width="17.2" height="17.2" fill="none" stroke="#FFFFFF" stroke-width="3" transform="rotate(45 24 24)"/></pattern></defs><rect width="100%" height="100%" fill="url(#p)" opacity="0.16"/></svg>`;
const head = (w, h) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}
body{position:relative;font-family:Inter,Arial,sans-serif;color:#fff}
.pat{position:absolute;inset:0}.brand{position:absolute;display:flex;align-items:center;gap:14px;font-family:Archivo;font-weight:800}
.ghost{position:absolute;opacity:.16}
</style></head><body>`;

const ideas = {
  tilifoun: {
    name: "Tilifoun", c1: "#EA580C", c2: "#431407", slogan: "Le bon téléphone, garanti.",
    big: "12 mois", sub: "de garantie, même sur le reconditionné.",
    phoneTitle: "Ta commande", rows: [["#FFD23F", "iPhone 13 · reconditionné A"], ["#2BD9A8", "Garantie : 12 mois"], ["#7FB2FF", "Reprise de l’ancien incluse"], ["#FF8A65", "Livraison demain"]],
  },
  marka: {
    name: "Marka", c1: "#DB2777", c2: "#4A0A2A", slogan: "Ton logo, sur tout, dès 10 pièces.",
    big: "10 pièces", sub: "ton logo sur un sweat, livré en 5 jours.",
    phoneTitle: "Club IIT · 40 sweats", rows: [["#FFD23F", "Logo déposé"], ["#2BD9A8", "Aperçu validé"], ["#7FB2FF", "Impression en cours"], ["#FF8A65", "Livraison : vendredi"]],
  },
  kuwwa: {
    name: "Kuwwa", c1: "#16A34A", c2: "#052E16", slogan: "La force, sans contrefaçon.",
    big: "100 %", sub: "vérifié : chaque pot a son certificat d’origine.",
    phoneTitle: "Whey 2 kg", rows: [["#2BD9A8", "Produit vérifié"], ["#FFD23F", "Certificat scanné"], ["#7FB2FF", "Livraison en 24 h"], ["#FF8A65", "Conseil : prise de masse"]],
  },
  aquaweld: {
    name: 'AquaWeld', c1: '#0A7E8C', c2: '#052A3A', slogan: 'Ce que la mer abîme, on le répare.',
    big: '−40 m', sub: 'inspection et soudure sous l’eau, sans sortir le navire du port.',
    phoneTitle: 'Coque · Quai 3', rows: [['#F2C94C', 'Corrosion détectée'], ['#FF6B5B', 'Fissure : 12 cm'], ['#2BD9A8', 'Soudure réalisée'], ['#7FD3FF', 'Rapport livré']],
  },
  aibm: {
    name: 'AI Business Manager', c1: '#1D4ED8', c2: '#0B1B4D', slogan: 'Cinq agents IA, une seule entreprise.',
    big: '5 en 1', sub: 'commercial, comptable, RH, marketing et manager, dans un seul tableau de bord.',
    phoneTitle: 'Aujourd’hui', rows: [['#FFD23F', 'Commercial : 12 prospects'], ['#2BD9A8', 'Comptable : 3 factures'], ['#FF8A65', 'RH : 2 entretiens'], ['#7FB2FF', 'Marketing : campagne lancée']],
  },
};
const logo = k => fs.readFileSync(path.join(D, k + '-logo.svg'), 'utf8').replace(/width="256" height="256"/, 'width="100%" height="100%"');

for (const [k, i] of Object.entries(ideas)) {
  const poster = head(760, 1080) + `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${i.c1} 0%,${i.c2} 100%)"></div>${pattern}
<div class="ghost" style="right:-60px;top:150px;width:420px;height:420px">${logo(k)}</div>
<div class="brand" style="left:66px;top:64px;font-size:34px"><span style="width:56px;height:56px;display:block">${logo(k)}</span>${i.name}</div>
<p style="position:absolute;left:62px;top:170px;font-family:Archivo;font-weight:900;font-size:${i.big.length > 7 ? 116 : 150}px;letter-spacing:-6px;line-height:1">${i.big}</p>
<p style="position:absolute;left:66px;top:340px;width:560px;font-size:28px;line-height:1.35">${i.sub}</p>
<div style="position:absolute;left:150px;top:500px;width:400px;height:720px;border-radius:52px;background:#111;padding:14px;transform:rotate(-6deg)">
 <div style="width:100%;height:100%;border-radius:40px;background:#F4F6FB;overflow:hidden">
  <div style="background:${i.c1};height:110px;display:flex;align-items:center;gap:12px;padding:0 30px;font-family:Archivo;font-weight:800;font-size:26px"><span style="width:40px;height:40px;display:block">${logo(k)}</span>${i.name.length > 10 ? 'AI Manager' : i.name}</div>
  <p style="color:#0A1128;font-family:Archivo;font-weight:800;font-size:28px;padding:30px 34px 12px">${i.phoneTitle}</p>
  ${i.rows.map(([c, t]) => `<div style="margin:12px 26px;background:#fff;border-radius:22px;box-shadow:0 6px 18px rgba(0,0,0,.08);padding:22px 22px;display:flex;align-items:center;gap:16px;color:#1B2133;font-size:21px"><span style="width:16px;height:16px;border-radius:50%;background:${c};flex:none"></span>${t}</div>`).join('')}
 </div></div></body></html>`;
  const card = head(960, 540) + `<div style="position:absolute;inset:0;background:${i.c1}"></div>${pattern}
<div class="ghost" style="right:-40px;top:120px;width:380px;height:380px">${logo(k)}</div>
<div class="brand" style="left:70px;top:78px;font-size:${i.name.length > 10 ? 50 : 60}px;letter-spacing:-1px"><span style="width:82px;height:82px;display:block">${logo(k)}</span>${i.name}</div>
<p style="position:absolute;left:68px;top:420px;font-family:Archivo;font-weight:700;font-size:36px">${i.slogan}</p></body></html>`;
  fs.writeFileSync(path.join(D, k + '-poster.html'), poster);
  fs.writeFileSync(path.join(D, k + '-card.html'), card);
}
console.log('ok');
