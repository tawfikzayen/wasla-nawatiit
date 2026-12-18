// Tawfik's three new ideas (Tilifoun, Marka, Kuwwa), his choice slide, team marks,
// the tournament slides and the combination rule (winner + runner-up at most).
const fs = require('fs'), path = require('path');
const P = path.join(__dirname, '..'), S = path.join(P, 'slides');
const rd = f => fs.readFileSync(path.join(S, f + '.html'), 'utf8');
const wr = (f, s) => fs.writeFileSync(path.join(S, f + '.html'), s);
const W = { Besoin: 15, 'Probl.': 10, 'Faisab.': 20, Valeur: 15, 'Marché': 15, 'Légal.': 10, 'Renta.': 15 };
const score = n => Object.entries(W).reduce((s, [k, w]) => s + n[k] * w, 0) / 5;
const label = s => s >= 80 ? ['hi', 'Candidat fort'] : s >= 65 ? ['mid', 'À améliorer'] : ['lo', 'Faible'];

const ideas = [
  { id: 'w-i-tilifoun', n: 1, tag: 'Commerce · Tech · Smartphones', name: 'Tilifoun', slogan: 'Le bon téléphone, garanti.',
    c: '#EA580C', dark: '#431407', poster: 'a06d1ae1ec6e09d31003a31651267fc4', card: 'a068acf5dc45ad3a6a8d4c484a0f011c', logo: '5cd06833dc1b722d82abe60e484c08ef', band: '021ac41da9b9cb3847d423e0654a25b5',
    alt: 'Visuel Tilifoun : « 12 mois » de garantie, même sur le reconditionné, et une commande sur téléphone',
    prob: 'Beaucoup de smartphones vendus en Tunisie sont importés en parallèle, sans garantie, et les contrefaçons sont courantes.',
    sol: 'Une boutique et un e-shop de téléphones neufs et reconditionnés certifiés, avec reprise de l’ancien téléphone et atelier de réparation.',
    val: 'Reconditionné certifié, garantie écrite de 12 mois et reprise : la confiance d’un grand magasin au prix du marché parallèle.',
    pros: ['Achat fréquent, marché massif', 'Diagnostic : compétence de l’équipe'], cons: ['Marges serrées, concurrence forte', 'Stock à financer'],
    inv: '≈ 120 000 DT', rev: 'Revenu : marge sur ventes, reprise, réparation',
    notes: { Besoin: 4, 'Probl.': 4, 'Faisab.': 4, Valeur: 3, 'Marché': 4, 'Légal.': 4, 'Renta.': 3 },
    aside: 'Tawfik : « Tilifoun vend des téléphones neufs et reconditionnés, avec une vraie garantie de 12 mois, la reprise de l’ancien et un atelier de réparation. Tout le monde achète un téléphone, mais les marges sont serrées et il faut financer le stock. 74. »',
    pill: ['mid', 'Marges serrées'] },
  { id: 'w-i-marka', n: 2, tag: 'E-commerce · B2B · Merch', name: 'Marka', slogan: 'Ton logo, sur tout, dès 10 pièces.',
    c: '#DB2777', dark: '#4A0A2A', poster: '5a013d64418efc207ff5cc7bdab69c5c', card: 'de566c38338b0d60bb2c0747d7c9cf40', logo: '38e25b90e693c54a6f917100a18685cd', band: 'fc4e6da637d53761ef0eadd5ea403fc2',
    alt: 'Visuel Marka : « 10 pièces », ton logo sur un sweat livré en 5 jours, et le suivi d’une commande sur téléphone',
    prob: 'Entreprises, clubs et associations étudiantes peinent à commander du merch personnalisé en petite quantité, vite et à bon prix.',
    sol: 'Un site où l’on dépose son logo, voit le rendu en direct et commande t-shirts, sweats, mugs et tote bags, imprimés en Tunisie.',
    val: 'Dès 10 pièces, aperçu en direct, livré en 5 jours : le merch sur mesure sans minimum de 500 pièces.',
    pros: ['Marges confortables', 'Commandes B2B récurrentes'], cons: ['Pics saisonniers : rentrée, événements', 'Qualité liée aux imprimeurs'],
    inv: '≈ 40 000 DT', rev: 'Revenu : marge par commande + contrats',
    notes: { Besoin: 3, 'Probl.': 3, 'Faisab.': 4, Valeur: 4, 'Marché': 4, 'Légal.': 5, 'Renta.': 4 },
    aside: 'Tawfik : « Marka imprime ton logo sur des t-shirts, des sweats ou des mugs, dès 10 pièces, avec un aperçu en direct et une livraison en 5 jours. Pour une entreprise, un club ou une promo. Les marges sont bonnes et les clients reviennent à chaque événement. 77. »',
    pill: ['win pop', 'Retenue'] },
  { id: 'w-i-kuwwa', n: 3, tag: 'E-commerce · Sport · Nutrition', name: 'Kuwwa', slogan: 'La force, sans contrefaçon.',
    c: '#16A34A', dark: '#052E16', poster: '3a1beb9d8cd0c91aa4713b75a81f7154', card: 'c3e711672fd86b936c70a1e01be37a8d', logo: '9846132b9d475713987d13afe29f8551', band: '3d45df3621fb786d2620069ce96966ff',
    alt: 'Visuel Kuwwa : « 100 % » vérifié, chaque pot a son certificat d’origine, et une commande de whey sur téléphone',
    prob: 'Les compléments pour le sport vendus en Tunisie sont souvent contrefaits ou d’origine inconnue.',
    sol: 'Un e-shop de compléments vérifiés et traçables, livrés en 24 h, avec un conseil personnalisé selon l’objectif.',
    val: 'Chaque produit a son certificat d’origine, scannable sur l’emballage.',
    pros: ['Salles de sport en plein essor', 'Abonnement mensuel possible'], cons: ['Autorisations sanitaires strictes', 'Revendeurs Instagram à bas prix'],
    inv: '≈ 60 000 DT', rev: 'Revenu : marge par commande + abonnement',
    notes: { Besoin: 3, 'Probl.': 3, 'Faisab.': 4, Valeur: 3, 'Marché': 3, 'Légal.': 3, 'Renta.': 4 },
    aside: 'Tawfik : « Kuwwa vend des compléments pour le sport, tous vérifiés, avec leur certificat d’origine, livrés en 24 heures. Le marché grandit avec les salles de sport, mais les autorisations sanitaires sont strictes et les revendeurs Instagram cassent les prix. 67. »',
    pill: ['mid', 'Légalité stricte'] },
];

for (const i of ideas) {
  const s = score(i.notes); i.score = s; const [pc, pl] = label(s);
  const bars = Object.entries(W).map(([k, w], j) => `<div class="vb" style="--i:${j}"><p class="vv">${i.notes[k]}</p><div class="vt"><div class="vf" style="height:${i.notes[k] * 20}%;background:${i.c}"></div></div><p class="vl">${k}</p><p class="vw">×${w}</p></div>`).join('');
  wr(i.id, `<section id="${i.id}" class="vi">
<img class="vi-img" src="/_blob/${i.poster}" alt="${i.alt}">
<div class="vi-band"><img src="/_blob/${i.band}" alt=""></div>
<p class="k">Tawfik · Idée ${i.n} / 3 · ${i.tag}</p>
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
`);
  console.log(i.id, s);
}
const [T, M, K] = ideas;

// choice slide
wr('w-c-tawfik', `<section id="w-c-tawfik" class="v vd">
<p class="k">Tawfik · Le choix</p>
<h2 class="t">Tawfik n’en garde <span class="hl">qu’une</span></h2>
<div class="g3">
${ideas.map((i, j) => `<div class="vc-card rise" style="--i:${j + 1}"><img src="/_blob/${i.card}" alt="Identité ${i.name}"><div class="vc-body"><div class="vc-row"><p class="vc-name">${i.name}</p><p class="vc-score">${i.score}</p></div><p class="pill ${i.pill[0]} fragment" data-fragment-index="${i === M ? 2 : 1}">${i.pill[1]}</p></div></div>`).join('\n')}
</div>
<p class="sub fragment" data-fragment-index="2">Marka : des marges confortables, des clients qui reviennent à chaque événement, et peu de stock à financer.</p>
<aside>Clic 1 : les deux idées écartées. Clic 2 : l’idée retenue. Tawfik : « Je garde… Marka, 77 : de bonnes marges, des clients qui recommandent à chaque rentrée, et presque pas de stock. » Transition : « Passons aux services humains avec Rayen. »</aside>
</section>
`);

// team slide marks
let e = rd('w-equipe');
e = e.replace(/<div class="mk" style="background:#1F6F5C">.*?alt="BioCycle"><\/div>/, ideas.map(i => `<div class="mk" style="background:${i.c}"><img src="/_blob/${i.logo}" alt="${i.name}"></div>`).join(''));
wr('w-equipe', e);

// finalists
let f = rd('w-finalistes');
f = f.replace('src="/_blob/fae1156c9bf2820a2d88adf4669fbdb0" alt="Identité FinPilot"', `src="/_blob/${M.card}" alt="Identité Marka"`)
  .replace('<p class="vc-name">FinPilot</p><p class="vc-score" style="font-size:44px">74</p></div><p class="cap2">Tawfik · logiciel B2B</p>', `<p class="vc-name">Marka</p><p class="vc-score" style="font-size:44px">${M.score}</p></div><p class="cap2">Tawfik · e-commerce B2B</p>`)
  .replace('<b>Demi-finale 2 · Logiciels B2B.</b> SkillBridge contre FinPilot.', '<b>Demi-finale 2 · Services aux entreprises.</b> SkillBridge contre Marka.');
wr('w-finalistes', f);

// semi-final 2
wr('w-demi2', `<section id="w-demi2" class="v vs">
<p class="k">Demi-finale 2 · Services aux entreprises</p>
<h2 class="t">SkillBridge <span class="hl">contre</span> Marka</h2>
<div class="vs2">
<div class="vs2-card rise" style="--i:1"><img src="/_blob/1583ea8d38fe0c061fc9e5b6b2792f60" alt="Identité SkillBridge" style="width:732px;height:360px"><div class="vs2-body"><div><p class="vs2-name">SkillBridge</p><p class="vs2-meta">Khaled · 81 / 100</p></div><p class="pill win pop fragment" data-fragment-index="1">Qualifié</p></div></div>
<div class="vs2-vs">VS</div>
<div class="vs2-card rise" style="--i:2"><img src="/_blob/${M.card}" alt="Identité Marka" style="width:732px;height:360px"><div class="vs2-body"><div><p class="vs2-name">Marka</p><p class="vs2-meta">Tawfik · ${M.score} / 100</p></div><p class="pill ko fragment" data-fragment-index="1">Éliminé</p></div></div>
</div>
<div class="note fragment" data-fragment-index="2"><p><b>${81 - M.score} points d’écart.</b> Marka dépend d’imprimeurs partenaires et d’une demande en pics, à la rentrée et aux événements. SkillBridge gagne sur le besoin et la faisabilité : tout est logiciel, et chaque PFE ramène une entreprise.</p></div>
<aside>Débat d’abord, rien n’est affiché. Khaled (pour SkillBridge) : « Faisabilité maximale, deux faces qui s’alimentent. » Tawfik (pour Marka) : « De bonnes marges, et des clients qui reviennent à chaque événement. » Rayen : « La grille a tranché… » Clic 1 : le verdict. Clic 2 : la raison.</aside>
</section>
`);

// combination rule: winner + runner-up at most
wr('w-fusion', `<section id="w-fusion" class="v vs" data-transition="fade">
<p class="k">04 · Notre règle de combinaison</p>
<h2 class="t">Louagi + une seule brique = <span class="hl">Wasla</span></h2>
<div class="vs2">
<div class="vs2-card rise" style="--i:1"><img src="/_blob/ad298cc452d776a61fe966cd28ad1d0c" alt="Identité Louagi" style="width:730px;height:360px"><div class="vs2-body"><div><p class="vs2-name">Louagi</p><p class="vs2-meta">Gagnant · la réservation de places</p></div><p class="pill win">1<sup>er</sup></p></div></div>
<div class="vs2-vs">+</div>
<div class="vs2-card rise" style="--i:2"><img src="/_blob/1583ea8d38fe0c061fc9e5b6b2792f60" alt="Identité SkillBridge" style="width:732px;height:360px"><div class="vs2-body"><div><p class="vs2-name">Pass Campus</p><p class="vs2-meta">De SkillBridge · −50 % pour les étudiants</p></div><p class="pill mid">2<sup>e</sup></p></div></div>
</div>
<div class="note rise" style="--i:3"><p><b>La règle :</b> le gagnant seul, ou combiné avec le deuxième, jamais plus. Hanan et Marka, éliminés en demi-finale, ne sont pas fusionnés : le premier produit reste simple.</p></div>
<aside>Omar : « Louagi gagne. Notre règle : le gagnant seul, ou combiné avec le deuxième, jamais plus. Nous prenons donc une seule brique à SkillBridge, le finaliste : le Pass Campus de Khaled, moitié prix sur les frais pour les étudiants. Les idées éliminées en demi-finale ne sont pas fusionnées, pour garder un premier produit simple. »</aside>
</section>
`);

// refinement slide: version 2 only adds the runner-up's brick
let a = rd('w-affine');
a = a.replace('<li><b>+</b> Pass Campus, Wasla Pro, trajet partagé</li>', '<li><b>+</b> Pass Campus, repris de SkillBridge (2<sup>e</sup>)</li>')
  .replace('Version 2 · la fusion', 'Version 2 · tout ajouter');
wr('w-affine', a);

// deck order
const d = JSON.parse(fs.readFileSync(path.join(P, 'deck.json'), 'utf8'));
const rep = { 'w-i-finpilot': 'w-i-tilifoun', 'w-i-inclusive': 'w-i-marka', 'w-i-biocycle': 'w-i-kuwwa' };
d.order = d.order.map(x => rep[x] || x);
d.sections.s3.start = 'w-i-tilifoun';
fs.writeFileSync(path.join(P, 'deck.json'), JSON.stringify(d));
for (const x of Object.keys(rep)) { const p = path.join(S, x + '.html'); if (fs.existsSync(p)) fs.unlinkSync(p); }
console.log('done');
