// Writes Omar's two new idea slides and updates his choice slide, team slide and deck order.
const fs = require('fs'), path = require('path');
const P = path.join(__dirname, '..'), S = path.join(P, 'slides');
const W = { Besoin: 15, 'Probl.': 10, 'Faisab.': 20, Valeur: 15, 'Marché': 15, 'Légal.': 10, 'Renta.': 15 };

const ideas = [
  { id: 'w-i-aquaweld', n: 1, tag: 'Services industriels · Maritime', name: 'AquaWeld', slogan: 'Ce que la mer abîme, on le répare.',
    c: '#0A7E8C', dark: '#052A3A', poster: '425fbf7a6eb5c29f75535705971f70cb', band: '8764cc44f6bba427437789384fa5a62e', logo: '9a3b1d17a3e541f27de510466ed9222d',
    alt: 'Visuel AquaWeld : « −40 m », inspection et soudure sous l’eau, et un rapport d’intervention sur téléphone',
    prob: 'Ports, navires et plateformes offshore doivent être réparés sous l’eau, une intervention rare, chère et difficile.',
    sol: 'Un robot sous-marin inspecte et repère fissures et corrosion, un plongeur soudeur répare, un rapport numérique documente tout.',
    val: 'Robot + plongeur certifié : on répare sans sortir le navire de l’eau, et chaque intervention est tracée.',
    pros: ['Besoin réel, clients solvables', 'Peu d’acteurs locaux'], cons: ['Hors des compétences de l’équipe', 'Matériel lourd, certifications'],
    inv: '≈ 350 000 DT', rev: 'Revenu : intervention + contrat de maintenance',
    notes: { Besoin: 4, 'Probl.': 4, 'Faisab.': 2, Valeur: 4, 'Marché': 3, 'Légal.': 3, 'Renta.': 4 },
    aside: 'Omar : « AquaWeld répare sous l’eau ce que la mer abîme : coques, quais, pipelines. Un robot inspecte, un plongeur soudeur répare, un rapport documente tout. Le besoin est réel et les clients paient bien, mais il faut des plongeurs certifiés et 350 000 dinars de matériel, loin de nos compétences. 67. »',
    pill: 'Capital lourd' },
  { id: 'w-i-aibm', n: 2, tag: 'SaaS · IA · PME', name: 'AI Business Manager', slogan: 'Cinq agents IA, une seule entreprise.',
    c: '#1D4ED8', dark: '#0B1B4D', poster: '4206da333273c9408244ebb08f330756', band: 'ec1da29267485c472616ee47a7076ff9', logo: 'b44da0109f3a0ac6d16c4ed540689157',
    alt: 'Visuel AI Business Manager : « 5 en 1 », cinq agents IA dans un seul tableau de bord sur téléphone',
    prob: 'Un patron de petite entreprise jongle avec cinq logiciels, ou fait tout seul : ventes, factures, recrutement, marketing.',
    sol: 'Une plateforme où cinq agents IA travaillent ensemble : commercial, comptable, RH, marketing, et un manager qui analyse.',
    val: 'Un seul système qui coordonne toute l’entreprise, au lieu de cinq outils qui ne se parlent pas.',
    pros: ['Compétences de l’équipe', 'Revenu récurrent'], cons: ['Odoo, Zoho, IA généralistes', 'Confiance pour la compta'],
    inv: '≈ 30 000 DT', rev: 'Revenu : abonnement mensuel',
    notes: { Besoin: 4, 'Probl.': 3, 'Faisab.': 3, Valeur: 3, 'Marché': 4, 'Légal.': 4, 'Renta.': 4 },
    aside: 'Omar : « AI Business Manager donne à une petite entreprise cinq agents IA qui travaillent ensemble : ventes, factures, recrutement, marketing et pilotage. C’est notre métier, et l’abonnement est récurrent. Mais Odoo, Zoho et les IA gratuites occupent déjà le terrain, et un patron hésite à confier sa comptabilité à une IA. 71. »',
    pill: 'Déjà équipé' },
];

const score = n => Object.entries(W).reduce((s, [k, w]) => s + n[k] * w, 0) / 5;
const label = s => s >= 80 ? ['hi', 'Candidat fort'] : s >= 65 ? ['mid', 'À améliorer'] : ['lo', 'Faible'];

for (const i of ideas) {
  const s = score(i.notes); i.score = s; const [pc, pl] = label(s);
  const bars = Object.entries(W).map(([k, w], j) => `<div class="vb" style="--i:${j}"><p class="vv">${i.notes[k]}</p><div class="vt"><div class="vf" style="height:${i.notes[k] * 20}%;background:${i.c}"></div></div><p class="vl">${k}</p><p class="vw">×${w}</p></div>`).join('');
  const html = `<section id="${i.id}" class="vi">
<img class="vi-img" src="/_blob/${i.poster}" alt="${i.alt}">
<div class="vi-band"><img src="/_blob/${i.band}" alt=""></div>
<p class="k">Omar · Idée ${i.n} / 3 · ${i.tag}</p>
<div class="vi-head"><div class="vi-tile" style="background:${i.c}"><img src="/_blob/${i.logo}" alt="Logomark ${i.name}"></div><div style="flex:1"><p class="vi-name" style="color:${i.dark}">${i.name}</p><p class="vi-slogan">${i.slogan}</p></div><div class="vi-scorebox"><p class="vi-num cu" style="--n:${s};color:${i.c}" aria-label="Score ${s} sur 100"></p><div class="vi-sbox"><p class="vi-of">/ 100</p><p class="pill ${pc}">${pl}</p></div></div></div>
<div class="vi-cards">
<div class="vc rise" style="--i:1;border-top-color:#B3261E"><p class="vh">Problématique</p><p class="vx">${i.prob}</p></div>
<div class="vc rise" style="--i:2;border-top-color:${i.c}"><p class="vh">Solution</p><p class="vx">${i.sol}</p></div>
<div class="vc rise" style="--i:3;border-top-color:#FCBF49"><p class="vh">Valeur ajoutée</p><p class="vx">${i.val}</p></div>
</div>
<div class="vi-mid">
<div class="vc vpm rise" style="--i:4"><p class="vh hp">＋ Avantages</p><ul>${i.pros.map(x => `<li>${x}</li>`).join('')}</ul></div>
<div class="vc vpm rise" style="--i:5"><p class="vh hm">− Inconvénients</p><ul>${i.cons.map(x => `<li>${x}</li>`).join('')}</ul></div>
<div class="vc vstat rise" style="--i:6;background:${i.dark};border-top-color:${i.c}"><p class="vsk">Investissement</p><p class="vsv">${i.inv}</p><p class="vsc">${i.rev}</p></div>
</div>
<div class="vi-chart" role="img" aria-label="Notes sur 5 : ${Object.keys(W).map(k => k + ' ' + i.notes[k]).join(' · ')}">
<div class="vth"><span>seuil 3</span></div>
${bars}
</div>
<aside>${i.aside}</aside>
</section>
`;
  fs.writeFileSync(path.join(S, i.id + '.html'), html);
  console.log(i.id, s);
}

// choice slide
const [a, b] = ideas;
let c = fs.readFileSync(path.join(S, 'w-c-omar.html'), 'utf8');
c = c.replace('src="/_blob/9d52f410415e7e3ad3a1c6977be9e8d0" alt="Identité Najah AI"', 'src="/_blob/76c771b7eef8d752a9aa3734e821b83d" alt="Identité AquaWeld"')
  .replace('<p class="vc-name">Najah AI</p><p class="vc-score">74</p>', `<p class="vc-name">AquaWeld</p><p class="vc-score">${a.score}</p>`)
  .replace('>IA gratuites<', `>${a.pill}<`)
  .replace('src="/_blob/a2588514901ca410e9aea0b5ad5be2d4" alt="Identité Recyclo"', 'src="/_blob/014acfc295203f2724e10393a03a6f52" alt="Identité AI Business Manager"')
  .replace('<p class="vc-name">Recyclo</p><p class="vc-score">77</p>', `<p class="vc-name">AI Business Manager</p><p class="vc-score">${b.score}</p>`)
  .replace('>Marges minces<', `>${b.pill}<`);
fs.writeFileSync(path.join(S, 'w-c-omar.html'), c);

// team slide marks
let e = fs.readFileSync(path.join(S, 'w-equipe.html'), 'utf8');
e = e.replace('<div class="mk" style="background:#6C3BFF"><img src="/_blob/8775c88efce39a76922bd3867bb7d1ec" alt="Najah AI"></div>', `<div class="mk" style="background:${a.c}"><img src="/_blob/${a.logo}" alt="AquaWeld"></div>`)
  .replace('<div class="mk" style="background:#0FA968"><img src="/_blob/2ab047f0c16ae58f18c9a5de6a4b2b7a" alt="Recyclo"></div>', `<div class="mk" style="background:${b.c}"><img src="/_blob/${b.logo}" alt="AI Business Manager"></div>`);
fs.writeFileSync(path.join(S, 'w-equipe.html'), e);

// deck order and section start
const d = JSON.parse(fs.readFileSync(path.join(P, 'deck.json'), 'utf8'));
d.order = d.order.map(x => x === 'w-i-najah' ? 'w-i-aquaweld' : x === 'w-i-recyclo' ? 'w-i-aibm' : x);
d.sections.s5.start = 'w-i-aquaweld';
fs.writeFileSync(path.join(P, 'deck.json'), JSON.stringify(d));
for (const f of ['w-i-najah', 'w-i-recyclo']) { const p = path.join(S, f + '.html'); if (fs.existsSync(p)) fs.unlinkSync(p); }
console.log('done');
