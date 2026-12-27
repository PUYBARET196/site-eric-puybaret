{
const $ = id => document.getElementById(id);
const COLS = {tout:'Tout', personnages:'Personnages', betes:'Bestiaire', paysages:'Paysages', marseille:'Marseille', matieres:'Or et matières', code:'Code 612', arbre:"L’Arbre aux mille noms", bateau:'Le Bateau de papier'};
/* pastille, puis fond de la galerie */
const TEINTES = {rouge:['#c4321c','#3d0b05','Rouge'], or:['#d9a02f','#3a2408','Or'], vert:['#6f9f63','#12301f','Vert'], bleu:['#5b9fc4','#0f2c40','Bleu'], nuit:['#1a2238','#05060f','Nuit'], clair:['#e6e4da','#3c423f','Clair']};
const PAR_ID = Object.fromEntries(OEUVRES.map(o => [o.id, o]));
const PREMIERES = 26;
let col = 'tout', teinte = '', mot = '', tout = false, liste = OEUVRES;

/* Vignettes */
const vignette = o => {
  const b = document.createElement('button'), i = new Image(), [w, h] = TAILLES[o.id];
  b.className = 'im'; b.dataset.o = o.id;
  b.style.setProperty('--r', (w / h).toFixed(3));
  i.loading = 'lazy'; i.width = w; i.height = h; i.src = `img/s/${o.id}.webp`;
  i.alt = o.titre ? `${o.titre}. ${o.desc}` : o.desc;
  b.append(i); return b;
};
document.querySelectorAll('[data-planches]').forEach(z => z.append(...z.dataset.planches.split(' ').map(id => vignette(PAR_ID[id]))));

/* Filtres */
const plat = s => s.toLowerCase().replace(/œ/g, 'oe').replace(/’/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const bouton = (zone, val, contenu, clic, nom) => {
  const b = document.createElement('button'); b.dataset.v = val; b.append(contenu);
  if (nom) { b.setAttribute('aria-label', nom); b.title = nom; }
  b.onclick = clic; zone.append(b);
};
/* Univers sans bouton de filtre : leurs images restent visibles dans « Tout » */
const SANS_BOUTON = ['arbre', 'bateau'];
for (const c in COLS) if (!SANS_BOUTON.includes(c)) bouton($('univers'), c, COLS[c], () => { col = c; maj(); });
bouton($('teintes'), '', 'Toutes les couleurs', () => { teinte = ''; maj(); });
for (const t in TEINTES) {
  const i = document.createElement('i'); i.style.setProperty('--c', TEINTES[t][0]);
  bouton($('teintes'), t, i, () => { teinte = teinte === t ? '' : t; maj(); }, TEINTES[t][2]);
}
const peindre = () => {
  const m = plat(mot.trim());
  liste = OEUVRES.filter(o => (col === 'tout' || o.col === col) && (!teinte || o.teinte === teinte) && (!m || plat([o.desc, o.titre || '', o.legende || '',COLS[o.col], o.col].join(' ')).includes(m)));
  const libre = col === 'tout' && !teinte && !m, vus = libre && !tout ? liste.slice(0, PREMIERES) : liste;
  $('mur').replaceChildren(...vus.map(vignette));
  $('plus').parentNode.hidden = vus.length === liste.length;
  $('plus').textContent = `Voir les ${liste.length} images`;
  $('compte').textContent = liste.length ? `${liste.length} image${liste.length > 1 ? 's' : ''}` : 'Aucune image ne correspond. Essayez une autre couleur ou un autre mot.';
  $('univers').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === col));
  $('teintes').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === teinte));
  $('galerie').style.background = teinte ? TEINTES[teinte][1] : '';
};
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const maj = () => document.startViewTransition && !calme ? document.startViewTransition(peindre).ready.catch(() => {}) : peindre();
$('cherche').oninput = e => { mot = e.target.value; peindre(); };
$('plus').onclick = () => { tout = true; peindre(); };
document.querySelectorAll('[data-col]').forEach(a => a.addEventListener('click', () => { col = a.dataset.col; teinte = mot = $('cherche').value = ''; peindre(); }));
peindre();

/* Visionneuse */
const vue = $('vue'); let serie = [], n = 0;
/* Les œuvres sont en .webp ; une couverture donne son nom complet */
const fichier = (taille, id) => `img/${taille}/${id.includes('.') ? id : id + '.webp'}`;
const montre = k => {
  n = (k + serie.length) % serie.length;
  const o = PAR_ID[serie[n]], im = $('vimg');
  im.src = fichier('s', o.id); im.alt = o.desc; im.style.maxHeight = '';
  /* Une petite couverture n’est pas agrandie au point d’être floue */
  const g = new Image(); g.onload = () => { if (serie[n] !== o.id) return; im.src = g.src; if (o.couv) im.style.maxHeight = g.naturalHeight * 1.4 + 'px'; }; g.src = fichier('l', o.id);
  $('vtitre').textContent = o.titre || COLS[o.col]; $('vdesc').textContent = o.legende || o.desc; $('vnum').textContent = `${n + 1} sur ${serie.length}`;
  vue.style.setProperty('--v', TEINTES[o.teinte][1]);
  $('prec').hidden = $('suiv').hidden = $('vnum').hidden = serie.length < 2;
  new Image().src = fichier('s', serie[(n + 1) % serie.length]);
};
const ouvreVue = id => { montre(serie.indexOf(id)); vue.showModal(); document.documentElement.style.overflow = 'hidden'; };
document.addEventListener('click', e => {
  const b = e.target.closest('.im'); if (!b) return;
  serie = b.closest('.mur') ? liste.map(o => o.id) : [...b.parentNode.children].map(x => x.dataset.o);
  ouvreVue(b.dataset.o);
});
vue.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
$('prec').onclick = () => montre(n - 1); $('suiv').onclick = () => montre(n + 1); $('ferme').onclick = () => vue.close();
vue.addEventListener('click', e => { if (e.target.tagName === 'FIGURE') vue.close(); });
vue.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') montre(n - 1); if (e.key === 'ArrowRight') montre(n + 1); });
let x0 = 0;
vue.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive:true});
vue.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) montre(n + (d < 0 ? 1 : -1)); });

/* Livres : la pile se déplie et se replie */
const pile = $('pile'), plusLivres = $('pluslivres');
const plie = v => { pile.classList.toggle('courte', v); plusLivres.setAttribute('aria-expanded', !v); plusLivres.textContent = v ? `Voir les ${pile.children.length} livres` : 'Replier la liste'; };
plie(true); plusLivres.parentNode.hidden = false;
plusLivres.onclick = () => { const v = !pile.classList.contains('courte'); plie(v); if (v) plusLivres.scrollIntoView({block:'center'}); };
/* Livres dont on a la couverture (data-couv) : le pavé devient cliquable */
const couvs = [...pile.querySelectorAll('[data-couv]')];
couvs.forEach(li => {
  const id = li.dataset.couv, t = li.querySelector('b'), nom = t.textContent, b = document.createElement('button');
  PAR_ID[id] = {id, couv:true, teinte:'nuit', titre:nom, desc:`Couverture du livre ${nom}`, legende:`${li.querySelector('span').textContent}, ${li.querySelector('i').textContent}`};
  b.textContent = nom; b.title = 'Voir la couverture'; b.setAttribute('aria-haspopup', 'dialog');
  b.onclick = () => { serie = couvs.filter(x => x.offsetParent).map(x => x.dataset.couv); ouvreVue(id); };
  t.replaceChildren(b);
});

/* Navigation */
const nav = $('nav'), menu = $('menu');
const ouvre = v => { nav.classList.toggle('ouvert', v); menu.setAttribute('aria-expanded', v); menu.textContent = v ? 'Fermer' : 'Menu'; };
menu.onclick = () => ouvre(!nav.classList.contains('ouvert'));
$('liens').addEventListener('click', () => ouvre(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') ouvre(false); });
new IntersectionObserver(([e]) => nav.classList.toggle('plein', !e.isIntersecting), {rootMargin:'-70px 0px 0px'}).observe(document.querySelector('.titre'));
const liens = [...$('liens').children], cible = {code612:'nouveautes', arbre:'nouveautes', bateau:'nouveautes'};
let section = '', fond = false;
const souligne = () => liens.forEach(a => a.classList.toggle('ici', a.hash === '#' + (fond ? 'contact' : section)));
const oeil = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) section = cible[e.target.id] || e.target.id; }); souligne(); }, {rootMargin:'-45% 0px -50%'});
/* Contact est trop court pour atteindre le milieu de l’écran : on le souligne quand le bas de page est visible */
new IntersectionObserver(([e]) => { fond = e.isIntersecting; souligne(); }).observe(document.querySelector('.droits'));
document.querySelectorAll('section[id],footer').forEach(s => oeil.observe(s));
}
