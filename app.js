const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const SKY = '#00baff'; // the shadow colour in the logo

/* ---------- state ---------- */
let saved = {}; try { saved = JSON.parse(localStorage.getItem('adam-site')) || {}; } catch {}
let {lang = 'en', theme = 'dark', algo = 0} = saved; // what the visitor picked last time
const save = () => { try { localStorage.setItem('adam-site', JSON.stringify({lang, theme, algo})); } catch {} };
const M = (y, m) => y * 12 + m - 1, NOW = new Date(), T0 = M(2022, 9), T1 = Math.max(M(2026, 12), M(NOW.getFullYear(), NOW.getMonth() + 1));
let ui = {view: 'grid', page: 0, dir: 0, filter: '', feed: 3, deck: 0, month: T1, list: false, cmd: null, taps: 0}, q = {i: 0, score: 0, pick: null};
const L = x => Array.isArray(x) ? x[lang === 'ar' ? 1 : 0] : x;
const tr = (en, ar) => lang === 'ar' ? ar : en;
const cpp = s => s.replaceAll('C++', 'C++\u200e'); // keeps the plus signs on the right side in Arabic
const reposAr = n => n === 1 ? 'مستودع واحد' : n === 2 ? 'مستودعين' : n < 11 ? `${n} مستودعات` : `${n} مستودعًا`;
const esc = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

// Timers and listeners that end with the next render
let ends = [];
const every = (ms, f) => { const t = setInterval(f, ms); ends.push(() => clearInterval(t)); };
const hear = (el, ev, f, o) => { el.addEventListener(ev, f, o); ends.push(() => el.removeEventListener(ev, f, o)); };

/* ---------- drawing ---------- */
const svg = d => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  projects: svg('<path d="M3 4h18v4H3zM4 10h16l-1.600 10.500H5.600z"/>'),
  skills: svg('<rect x="2" y="2" width="9" height="9" rx="2"/><rect x="13" y="2" width="9" height="9" rx="2"/><rect x="2" y="13" width="9" height="9" rx="2"/><rect x="13" y="13" width="9" height="9" rx="2"/>'),
  about: svg('<circle cx="12" cy="7" r="5"/><path d="M2.500 22a9.500 8 0 0 1 19 0z"/>'),
  contact: svg('<path d="M3 3h18a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 21 17h-8l-6 5v-5H3a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 3 3z"/>'),
  quiz: svg('<path d="M7 6h10a6 6 0 0 1 5.800 7.500l-.9 3.400a3 3 0 0 1-5.300 1L15 16H9l-1.600 1.900a3 3 0 0 1-5.300-1l-.9-3.400A6 6 0 0 1 7 6zm0 3v2H5v2h2v2h2v-2h2v-2H9V9zm9 1.500a1.300 1.300 0 1 0 .01 0z"/>'),
  mail: line('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
  linkedin: svg('<path d="M4 3.200a2.200 2.200 0 1 0 .01 0zM2.200 9h3.700v12H2.200zM8.400 9H12v1.700C12.700 9.500 14 8.700 15.800 8.700c3.700 0 4.700 2.400 4.700 5.600V21h-3.800v-6c0-1.600-.4-2.900-2.100-2.900-1.800 0-2.500 1.300-2.500 3V21H8.400z"/>'),
  github: svg(`<path d="${ICONS.GitHub[1]}"/>`),
  pin: svg('<path d="M12 1.500a8 8 0 0 0-8 8c0 6 8 13 8 13s8-7 8-13a8 8 0 0 0-8-8zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>'),
  play: svg('<path d="M7 4v16l13-8z"/>'), stop: svg('<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'),
  sun: line('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19"/>'),
  moon: svg('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>'),
  face: line('<rect x="3" y="4" width="18" height="14" rx="4"/><path d="M9 9.500v.5M15 9.500v.5M9 13.500q3 2 6 0M10 18l2 3 2-3"/>'),
  left: line('<path d="m15 5-7 7 7 7"/>'), right: line('<path d="m9 5 7 7-7 7"/>'), out: line('<path d="M7 17 17 7M8 7h9v9"/>'), down: line('<path d="M12 4v14M6 12l6 6 6-6"/>'),
  work: line('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>'), study: line('<path d="M2 9l10-5 10 5-10 5zM6 11.500V17q6 4 12 0v-5.500M22 9v6"/>'),
  train: line('<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>'), vol: line('<path d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20z"/>'), cert: line('<circle cx="12" cy="9" r="6"/><path d="m8.500 14-1.500 8 5-3 5 3-1.500-8"/>'),
  school: svg('<path d="M12 2 2 8v2h20V8zM4 12h3v7H4zM10.500 12h3v7h-3zM17 12h3v7h-3zM2 20h20v2H2z"/>'), zoom: line('<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5M11 8v6M8 11h6"/>'),
  commit: line('<circle cx="12" cy="12" r="4"/><path d="M2 12h6M16 12h6"/>'), repo: line('<path d="M5 3h14v18H7a2 2 0 0 1-2-2zM5 17h14"/>'), pr: line('<circle cx="6" cy="5" r="2.500"/><circle cx="6" cy="19" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M6 8v8M18 16V9a3 3 0 0 0-3-3h-3m2-3-3 3 3 3"/>'), star: line('<path d="m12 3 2.800 5.800 6.200.9-4.500 4.400 1 6.300L12 17.500l-5.500 2.900 1-6.300L3 9.700l6.200-.9z"/>'),
  bolt: svg('<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'), find: line('<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/>'), rows: line('<path d="M4 6h16M4 12h16M4 18h16"/>'), x: line('<path d="M5 5l14 14M19 5 5 19"/>'), swap: line('<path d="M4 8h15l-4-4M20 16H5l4 4"/>')
};
const logo = '<span class="ad" aria-hidden="true"><i></i><b></b></span>';
const squiggle = '<svg viewBox="0 0 200 16" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 9C50 3 110 1 150 3 130 6 104 9 92 13 120 10 160 10 198 12"/></svg>';
const title = (t, emoji) => `<h2 class="ttl"><i>#</i> <b>${t}</b> ${emoji}${squiggle}</h2>`;
const brand = n => ICONS[n] ? `<svg viewBox="0 0 24 24" role="img" aria-label="${n}"><path d="${ICONS[n][1]}"/></svg>` : '';
const tool = n => `<span class="tool" data-tip="${n}" style="--b:${ICONS[n][2] || ICONS[n][0]};--bl:${n === 'Java' ? '#c25e00' : ICONS[n][0]}">${brand(n)}</span>`;
const POS = {cyber: '18%', college: '14%', hub: '62%', coursera: '40%', life: '50%', bank: '92%'};
const band = (p, alt) => {
  if (p.art) { const c = ART_COLOURS[p.art]; return `<div class="band" style="--tint:${c.bg}"><svg viewBox="0 0 400 320" aria-hidden="true" style="${Object.entries(c).map(([k, v]) => `--${k === 'bg' ? 'bg2' : k}:${v}`).join(';')}">${ART[p.art]()}</svg></div>`; }
  return `<div class="band${p.tall ? ' tall' : ''}${p.framed ? ' framed' : ''}" style="--tint:${p.tint || '#fff'};--pos:${POS[p.id] || '0'}"><img src="img/${p.img[0]}.webp" alt="${alt ? p.name + ' screenshot' : ''}"></div>`;
};
const ext = 'target="_blank" rel="noopener"';
const links = p => `<div class="btns">${p.links.map(([t, u], i) => `<a class="btn${i ? ' alt' : ''}" href="${u}" ${ext}>${L(t)}</a>`).join('')}</div>`;
const STATES = {done: ['Complete', 'مكتمل'], wip: ['In progress', 'قيد التنفيذ'], hold: ['Paused', 'متوقف']};
const state = s => `<span class="state" data-s="${s}">${L(STATES[s])}</span>`;
const orgLogo = r => r.logo ? `<img class="org" src="logos/${r.logo}.webp" alt="">` : `<span class="org ic">${I.school}</span>`;
const month = (t, full) => `${full && lang === 'en' ? FULL[t % 12] : L(MONTHS[t % 12])} ${Math.floor(t / 12)}`;
const span = r => r.when ? L(r.when) : M(...r.from) === M(...r.to) ? month(M(...r.from)) : `${month(M(...r.from))} – ${month(M(...r.to))}`;

function card(p, big) {
  return `<article class="card${big ? ' big' : ''}" data-id="${p.id}">${band(p, big)}
    <div class="head"><h3><a href="#p/${p.id}">${p.name}</a></h3>${state(STATE[p.id])}</div>
    <div class="tech">${p.stack.map(tool).join('')}<span class="who">${L(p.team)}</span></div>
    <div class="desc"><p>${L(p.sum)} ${L(p.more)}</p></div>${big ? links(p) : ''}</article>`;
}
// Six places on a page, like Omar's. CyberAware takes four of them.
function pagesOf(list, big) {
  const out = [[]]; let used = 0;
  for (const p of list) { const c = big && p.id === 'cyber' ? 4 : 1; if (used + c > 6) { out.push([]); used = 0; } out.at(-1).push(p); used += c; }
  return out;
}

/* ---------- activity ---------- */
const dayAt = i => new Date(Date.parse(CONTRIB_FROM) + i * 864e5), TOTAL = CONTRIB.reduce((a, b) => a + b, 0);
const dayName = d => `${d.getUTCDate()} ${L(MONTHS[d.getUTCMonth()])} ${d.getUTCFullYear()}`;
const level = n => n === 0 ? 0 : n < 3 ? 1 : n < 7 ? 2 : n < 13 ? 3 : 4;
const times = n => tr(n ? `${n} contribution${n > 1 ? 's' : ''}` : 'No contributions', n ? `${n} مساهمة` : 'لا مساهمات');
function heat() {
  const weeks = Math.ceil(CONTRIB.length / 7), names = [];
  for (let i = 7; i < CONTRIB.length; i++) { const d = dayAt(i); if (d.getUTCDate() === 1) names.push(`<span style="grid-column:${Math.floor(i / 7) + 1}/span 4">${L(MONTHS[d.getUTCMonth()])}</span>`); }
  return `<div class="heat"><div class="months" style="--w:${weeks}" aria-hidden="true">${names.join('')}</div>
    <div class="cells" style="--w:${weeks}" aria-hidden="true">${CONTRIB.map((n, i) => `<i data-l="${level(n)}" data-tip2="${times(n)}, ${dayName(dayAt(i))}"></i>`).join('')}</div>
    <p><span>${tr(`${TOTAL} contributions in the last year`, `${TOTAL} مساهمة خلال آخر سنة`)}<em class="live"><i></i>${tr('updated', 'آخر تحديث')} ${dayName(new Date(UPDATED))}</em></span><span class="less" aria-hidden="true">${tr('Less', 'أقل')} ${[0, 1, 2, 3, 4].map(l => `<i data-l="${l}"></i>`).join('')} ${tr('More', 'أكثر')}</span></p>
    ${facts()}${langBar()}</div>`;
}
const DOT = {Python: '#4b8bd4', 'C++': '#f34b7d', Dart: '#00b4ab', Java: '#e08a2c'};
function feed() {
  const one = a => {
    const miles = !a.to && MILES[a.y * 100 + a.m];
    const c = Object.entries(a.commits || {}), sum = c.reduce((s, x) => s + x[1], 0), top = c[0]?.[1], name = a.to ? tr(`${FULL[a.to - 1]} – ${FULL[a.m - 1]}`, `${MONTHS[a.to - 1][1]} – ${MONTHS[a.m - 1][1]}`) : tr(FULL[a.m - 1], MONTHS[a.m - 1][1]);
    const row = ([n, k]) => `<li><a href="${GH}${n}" ${ext}>${n === 'CybrAdm' ? tr('GitHub profile page', 'صفحة GitHub') : n}</a><small>${tr(`${k} commit${k > 1 ? 's' : ''}`, `${k} commit`)}</small><u style="--v:${k / top}"></u></li>`;
    const block = (icon, h, li) => `<div class="ev"><span class="dot">${I[icon]}</span><h4>${h}</h4><ul>${li}</ul></div>`;
    return `<section class="mon"><h3><b>${name}</b> ${a.y}</h3>${!c.length && !miles ? `<p>${tr('No activity on GitHub.', 'لا يوجد نشاط على GitHub.')}</p>` : ''}
      ${miles ? block('star', tr('Milestones', 'محطات'), miles.map(m => `<li class="mile"><img class="org" src="logos/${m[2]}.webp" alt="">${tr(m[0], m[1])}</li>`).join('')) : ''}
      ${c.length ? block('commit', tr(`Created ${sum} commits in ${c.length} ${c.length > 1 ? 'repositories' : 'repository'}`, `${sum} commit في ${reposAr(c.length)}`), c.slice(0, 5).map(row).join('') + (c.length > 5 ? `<li class="rest"><details><summary>${tr(`${c.length - 5} more repositories`, `${c.length - 5} مستودعات أخرى`)}</summary><ul>${c.slice(5).map(row).join('')}</ul></details></li>` : '')) : ''}
      ${a.repos ? block('repo', tr(`Created ${a.repos.length} ${a.repos.length > 1 ? 'repositories' : 'repository'}`, `مستودعات جديدة: ${a.repos.length}`), a.repos.map(([n, l, d]) => `<li><a href="${GH}${n}" ${ext}>${n === 'CybrAdm' ? tr('GitHub profile page', 'صفحة GitHub') : n}</a>${l ? `<small class="lng" style="--d:${DOT[l]}">${l}</small>` : ''}<time>${tr(`${MONTHS[a.m - 1][0]} ${d}`, `${d} ${MONTHS[a.m - 1][1]}`)}</time></li>`).join('')) : ''}
      ${a.prs ? block('pr', tr('Opened 1 pull request', 'pull request واحد'), a.prs.map(([n, k]) => `<li><a href="${GH}${n}" ${ext}>${n}</a>${k ? `<time class="mrg"><b>${k}</b> ${tr('merged', 'تم دمجه')}</time>` : ''}</li>`).join('')) : ''}</section>`;
  };
  return `<div class="feed">${ACTIVITY.slice(0, ui.feed).map(one).join('')}</div>${ui.feed < ACTIVITY.length ? `<div class="pager"><button class="wide" data-more>${tr('Show more activity', 'اعرض المزيد')}</button></div>` : ''}`;
}

/* ---------- the time machine on the About page ---------- */
const LANES = (() => {
  const out = [];
  for (const kinds of [['study'], ['work', 'train'], ['vol']]) {
    const mine = [];
    for (const r of ROLES.filter(r => kinds.includes(r.kind))) {
      const a = Math.max(T0, M(...r.from)), b = Math.max(a + 4, M(...r.to)); // short ones keep room for their logo
      const lane = mine.find(l => l.end <= a) || (mine.push({end: 0, items: []}), mine.at(-1));
      lane.items.push({r, a, w: Math.max(1, Math.min(T1 + 1, M(...r.to)) - a)}); lane.end = b;
    }
    out.push(...mine);
  }
  return out;
})();
const N = T1 - T0 + 1, activeAt = t => ROLES.filter(r => M(...r.from) <= t && t <= M(...r.to));
function machine() {
  return `<div class="tm"><div class="tmh"><h2>${tr('Pick a month, see what I was doing', 'اختر شهرًا، وشاهد ماذا كنت أفعل')}</h2><button class="btn alt" data-play>${I.play}<span>${tr('Play my years', 'شغّل سنواتي')}</span></button></div>
    <div class="lanes" dir="ltr"><div class="years" aria-hidden="true">${Array.from({length: Math.floor(T1 / 12) - 2022}, (_, i) => 2023 + i).map(y => `<span style="left:${(M(y, 1) - T0) / N * 100}%">${y}</span>`).join('')}</div>
      ${LANES.map(l => `<div class="lane">${l.items.map(({r, a, w}) => `<button data-role="${r.id}" style="left:${(a - T0) / N * 100}%;width:${w / N * 100}%;--k:${KIND[r.kind][2]}" class="${M(...r.to) > T1 ? 'open' : ''}" aria-label="${r.name}, ${L(r.role)}">${orgLogo(r)}<span>${r.name}</span></button>`).join('')}</div>`).join('')}
      <div class="now" id="now"></div></div>
    <input type="range" id="scrub" dir="ltr" min="0" max="${N - 1}" value="${ui.month - T0}" aria-label="${tr('Month', 'الشهر')}">
    <div class="key">${Object.values(KIND).map(k => `<span style="--k:${k[2]}"><i></i>${L(k)}</span>`).join('')}</div>
    <div class="then" id="then" aria-live="polite"></div></div>`;
}
function drawMonth() {
  const box = $('#then'); if (!box) return;
  const act = activeAt(ui.month), ids = act.map(r => r.id);
  $('#now').style.left = (ui.month - T0 + .5) / N * 100 + '%';
  $('#scrub').value = ui.month - T0; $('#scrub').style.setProperty('--v', (ui.month - T0) / (N - 1) * 100 + '%');
  $$('.lane button').forEach(b => b.classList.toggle('on', ids.includes(b.dataset.role)));
  const n = act.length;
  box.innerHTML = `<h3><b>${month(ui.month, 1)}</b>${tr(n === 1 ? 'one thing at a time' : `${n} things at once`, n === 1 ? 'شيء واحد في الوقت نفسه' : n === 2 ? 'شيئان في الوقت نفسه' : `${n} أشياء في الوقت نفسه`)}</h3><ul>${act.map(r => `<li style="--k:${KIND[r.kind][2]}">${orgLogo(r)}<b>${r.name}</b><span>${L(r.role)}</span></li>`).join('')}</ul>`;
}
let playing = 0;
function playYears() {
  const label = p => { const b = $('[data-play]'); if (b) b.innerHTML = p ? `${I.stop}<span>${tr('Pause', 'إيقاف')}</span>` : `${I.play}<span>${tr('Play my years', 'شغّل سنواتي')}</span>`; };
  if (playing) { clearInterval(playing); playing = 0; return label(0); }
  if (ui.month >= T1) ui.month = T0; label(1); drawMonth();
  playing = setInterval(() => { if (!$('#then') || ui.month >= T1) { clearInterval(playing); playing = 0; return label(0); } ui.month++; drawMonth(); }, 190);
}

const roleRow = r => `<li><details name="roles"><summary>${orgLogo(r)}<b>${r.name}</b><span>${L(r.role)}</span><time>${span(r)}</time></summary><p>${L(r.text)}</p></details></li>`;
const newest = kind => ROLES.filter(r => r.kind === kind).sort((a, b) => M(...b.to) - M(...a.to));
const box = (icon, h, kind, more = '') => `<section class="box"><h3>${I[icon]}${h}</h3><ul>${newest(kind).map(roleRow).join('')}</ul>${more}</section>`;
const wall = () => `<div class="vol"><h2><s>#</s> <i>${tr('My', '')}</i> ${tr('Volunteering', 'التطوع')} 🤝</h2><ul>${newest('vol').map(r => `<li>${orgLogo(r)}<div><b>${r.name}</b><span>${L(r.role)}</span><time>${span(r)}</time></div><p>${L(r.text)}</p></li>`).join('')}<li class="next"><a href="#contact"><b>${tr('Next: your team?', 'التالي: فريقك؟')}</b><span>${tr('Say hi', 'تواصل معي')}</span></a></li></ul></div>`;
const certFace = c => c.img ? `<img src="certs/${c.img}.webp" alt="${L(c.t)}, ${c.by}">` : `<div class="ielts"><img src="logos/ielts.webp" alt=""><b>6.5</b><span>${tr('Overall band, Academic', 'الدرجة الكلية، أكاديمي')}</span><small>CEFR B2, Sep 2026</small></div>`;
const cvBtn = `<a class="cvb" href="cv/Adam-Ahmed-CV.pdf" download>`;

/* ---------- pages ---------- */
const PAGES = {
  projects() {
    const langs = ['Python', 'Flutter', 'C++', 'Java'], f = ui.filter, list = PROJECTS.filter(p => !f || p.lang === f), pages = pagesOf(list, !f);
    ui.page = Math.min(ui.page, pages.length - 1);
    const arrow = (d, icon, t) => `<button data-go="${d}" ${pages[ui.page + d] ? '' : 'disabled'} aria-label="${t}">${icon}</button>`;
    return stats() + title(tr('Projects', 'المشاريع'), '🖥️') +
      `<div class="sub"><p>${ui.view === 'act' ? tr('What I’ve been building and doing lately, month by month.', 'ما بنيته وفعلته مؤخرًا، شهرًا بشهر.') : tr('Everything I’ve built so far, with my teams and on my own. ⭐', 'كل ما بنيته حتى الآن، مع فِرقي وبمفردي. ⭐')}</p>
       <div class="seg"><button data-view="grid" aria-pressed="${ui.view === 'grid'}">${tr('Projects', 'المشاريع')}</button><button data-view="act" aria-pressed="${ui.view === 'act'}">${tr('Activity', 'النشاط')}</button></div></div>` +
      (ui.view === 'act' ? feed() : `<div class="chips">${['', ...langs].map(l => `<button data-filter="${l}" aria-pressed="${f === l}">${cpp(l) || tr('All', 'الكل')}<span>${PROJECTS.filter(p => !l || p.lang === l).length}</span></button>`).join('')}<button class="tog" data-list aria-pressed="${ui.list}" aria-label="${tr('Show as a list', 'عرض كقائمة')}">${I.rows}</button></div>
        ${ui.list ? `<ul class="rows">${list.map(p => `<li><a href="#p/${p.id}">${band(p)}<b>${p.name}</b><span class="sl"><em>${L(p.sum)} ${L(p.more)}</em></span><i>${p.stack.map(tool).join('')}</i>${state(STATE[p.id])}</a></li>`).join('')}</ul>` : `<div class="grid" data-dir="${ui.dir}">${pages[ui.page].map(p => card(p, !f && p.id === 'cyber')).join('')}</div>
        <div class="pager">${arrow(-1, tr(I.left, I.right), tr('Previous projects', 'المشاريع السابقة'))}<a class="wide" href="https://github.com/CybrAdm?tab=repositories" ${ext}>${tr('view all projects', 'كل المشاريع على GitHub')} ${I.out}</a>${arrow(1, tr(I.right, I.left), tr(`Next projects, page ${ui.page + 1} of ${pages.length}`, `المشاريع التالية، صفحة ${ui.page + 1} من ${pages.length}`))}</div>`}`) + heat();
  },
  skills() {
    return title(tr('Skills', 'المهارات'), '🛠️') + `<div class="sub"><p>${tr('What I use, and which projects I used it in. 😊', 'ما أستخدمه، وفي أي مشاريع استخدمته. 😊')}</p></div>
      <div class="acc">${SKILLS.map(([g, l], i) => `<details${i < 2 ? ' open' : ''}><summary><i>#</i>${L(g)}</summary><ul>${l.map(([n, d]) => `<li><i style="--b:${n === 'Java' ? '#e76f00' : ICONS[n][0]}" aria-hidden="true">${brand(n)}</i><strong>${cpp(n)}<small>${L(d)}</small></strong><div class="proof">${PROJECTS.filter(p => p.stack.includes(n)).map(p => `<a href="#p/${p.id}">${band(p)}${p.name}</a>`).join('')}</div></li>`).join('')}</ul></details>`).join('')}</div>`;
  },
  about() {
    const story = STORY.map(([a, b, e, t]) => `<h2><s>#</s> <i>${L(a)}</i> ${L(b)} ${e}</h2><p>${t ? L(t) : `<span class="todo">${tr('Needs a few lines from you: why programming?', 'يحتاج بضعة أسطر منك: لماذا البرمجة؟')}</span>`}</p>`).join('');
    return title(tr('About', 'عني'), '🙋🏻‍♂️') + machine() + `<div class="two"><div>${story}
        <h2 class="ch"><s>#</s> <i>${tr('My', '')}</i> ${tr('Certificates', 'الشهادات')} 📜</h2>
        <div class="deck" id="deck">${CERTS.map((c, i) => `<button data-cert="${i}" data-pos="${(i - ui.deck + CERTS.length) % CERTS.length}" aria-label="${L(c.t)}, ${c.by}">${certFace(c)}</button>`).join('')}</div>
        <div class="dk"><button data-deck="-1" aria-label="${tr('Previous certificate', 'الشهادة السابقة')}">${tr(I.left, I.right)}</button><p id="dkt"></p><button data-deck="1" aria-label="${tr('Next certificate', 'الشهادة التالية')}">${tr(I.right, I.left)}</button></div></div>
      <div><button class="frame" data-flip aria-label="${tr('Photo of Adam Ahmed. Press to see his logo', 'صورة آدم أحمد. اضغط لترى شعاره')}"><img src="img/adam.webp" width="600" height="500" alt="">${logo}</button>
        ${box('work', tr('Work', 'العمل'), 'work', `${cvBtn}${tr('Download CV', 'تحميل السيرة الذاتية')} ${I.down}</a>`)}
        ${box('study', tr('Education', 'التعليم'), 'study', degree())}${box('train', tr('Training', 'التدريب'), 'train')}</div></div>${wall()}${quotes()}`;
  },
  contact() {
    return title(tr('Contact', 'تواصل'), '✉️') + `<div class="sub"><p>${tr('I’m looking for a software engineering internship. Email is the fastest way to reach me. 💬', 'أبحث عن تدريب في هندسة البرمجيات. البريد الإلكتروني أسرع وسيلة للتواصل معي. 💬')}</p></div>
      <div class="panel"><div class="wave">${I.face}</div><button class="mailto" data-mail dir="ltr">${EMAIL}</button><small id="mailmsg">${tr('Tap the address to copy it', 'اضغط على البريد لنسخه')}</small><div class="btns"><a class="btn" href="mailto:${EMAIL}">${tr('Send an email', 'أرسل بريدًا')}</a><a class="btn alt" href="${LINKEDIN}" ${ext}>LinkedIn</a><a class="btn alt" href="${GH}" ${ext}>GitHub</a></div></div>${mailForm()}`;
  },
  quiz() {
    const head = title('Quiz', '🎮') + `<div class="sub"><p>${tr('Five questions about my projects. You get one try at each. 😄', 'خمسة أسئلة عن مشاريعي، ولكل سؤال محاولة واحدة. 😄')}</p></div>`;
    if (q.i >= QUIZ.length) return head + `<div class="qz"><p class="score">${q.score} / ${QUIZ.length}</p><button class="next" data-quiz="again">${tr('Play again', 'العب مجددًا')}</button></div>`;
    const [t, opts, right] = QUIZ[q.i], done = q.pick !== null;
    return head + `<div class="qz"><small><span>${tr('Question', 'سؤال')} ${q.i + 1} / ${QUIZ.length}</span><span>${tr('Score', 'النتيجة')} ${q.score}</span></small><div class="prog" style="--v:${(q.i + done) / QUIZ.length}"></div><h3>${L(t)}</h3>
      ${opts.map((o, i) => `<button data-pick="${i}" ${done ? 'disabled' : ''} class="${done && i === right ? 'ok' : done && i === q.pick ? 'no' : ''}">${o}</button>`).join('')}
      ${done ? `<button class="next" data-quiz="next">${q.i + 1 < QUIZ.length ? tr('Next question', 'السؤال التالي') : tr('See the score', 'اعرض النتيجة')}</button>` : ''}</div>`;
  },
  project(id) {
    const n = PROJECTS.findIndex(p => p.id === id), p = PROJECTS[n], at = i => PROJECTS[(i + PROJECTS.length) % PROJECTS.length];
    const mine = p.part ? L(p.part) : p.solo ? tr('All of it', 'المشروع كله') : `<span class="todo">${L(TODO)}</span>`;
    return `<a class="back" href="#projects">${tr('← All projects', '→ كل المشاريع')}</a><br>` + title(p.name, '') +
      `<div class="pg"><div><p class="lead">${L(p.sum)}</p><p>${L(p.more)}</p>${links(p)}<button class="btn alt shr" data-share>${tr('Share this project', 'شارك المشروع')}</button></div>
       <dl>${[[tr('State', 'الحالة'), state(STATE[id])], [tr('My part', 'دوري'), mine], [tr('Team', 'الفريق'), L(p.team)], [tr('When', 'التاريخ'), L(p.date)], [tr('Built with', 'الأدوات'), `<span class="tech">${p.stack.map(tool).join('')}</span>`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
       ${flow(id)}
       <div class="shots${p.tall ? ' tall' : ''}${p.framed ? ' framed' : ''}" style="--tint:${p.tint || ''}">${p.art ? band(p) : p.img.map((f, i) => `<button data-zoom="img/${f}.webp" aria-label="${tr('Enlarge screenshot', 'تكبير الصورة')} ${i + 1}"><img src="img/${f}.webp" alt="${p.name} screenshot ${i + 1}"></button>`).join('')}</div>
       ${codeBox(id)}${similar(p)}
       <div class="pn"><a href="#p/${at(n - 1).id}">${tr('←', '→')} ${at(n - 1).name}</a><a href="#p/${at(n + 1).id}">${at(n + 1).name} ${tr('→', '←')}</a></div>`;
  }
};
const NAV = [['projects', ['Projects', 'المشاريع'], SKY], ['skills', ['Skills', 'المهارات'], '#f43f5e'], ['about', ['About', 'عني'], '#f59e0b'], ['contact', ['Contact', 'تواصل'], '#8b5cf6'], ['quiz', ['Quiz', 'Quiz'], '#22c55e']];

function route() {
  const h = location.hash.slice(1) || 'projects';
  if (h.startsWith('p/')) return PROJECTS.some(p => p.id === h.slice(2)) ? h : 'oops';
  return h === 'fast' || NAV.some(n => n[0] === h) ? h : 'oops';
}

function render() {
  ends.forEach(f => f()); ends = [];
  const r = route(), sect = r.startsWith('p/') ? 'projects' : r, small = r !== 'projects';
  root.lang = lang; root.dataset.theme = theme;
  root.style.setProperty('--acc', NAV.find(n => n[0] === sect)?.[2] || SKY); // every page wears its own colour
  const site = $('#site'); site.lang = lang; site.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const btn = (d, icon, t) => `<button ${d} aria-label="${t}" title="${t}">${icon}</button>`;
  const tools = [`<button data-algo>${ALGOS[algo][0]}</button>`, btn('data-sort', I.play, tr('Shuffle and sort the bar', 'بعثر الشريط ورتبه')),
    btn('data-cmd', I.find, tr('Search, Ctrl K', 'بحث، Ctrl K')), btn('data-fast', I.bolt, tr('The 30-second version', 'نسخة 30 ثانية')),
    `<button data-lang lang="${lang === 'ar' ? 'en' : 'ar'}">${lang === 'ar' ? 'English' : 'عربي'}</button>`, btn('data-mode', theme === 'light' ? I.moon : I.sun, theme === 'light' ? tr('Dark mode', 'الوضع الداكن') : tr('Light mode', 'الوضع الفاتح'))].join('');
  site.innerHTML = `<main class="${small ? 'small' : ''}"><header class="top"><button class="ava" data-ava aria-label="Adam Ahmed">${logo}</button>
    <div class="hi"><div class="row"><h1>${tr('Hey, I’m', 'أهلًا، أنا')} <em>${tr('Adam Ahmed', 'آدم أحمد')}</em> <span class="hand">👋🏻</span></h1><div class="tools">${tools}</div></div><hr><p class="typed">${tr('I build', 'أبني')} <b id="typed"></b></p>
      <p class="bio">${tr('I’m a software engineering student who’s', 'أنا طالب هندسة برمجيات عندي')} <b class="age" id="age" dir="ltr"></b> ${tr('years old with a passion for building apps. I’ve learned a lot in college and on my own, and have completed several projects. I’m still studying, and I’m excited to start my professional journey with an internship. Curious to learn more? Feel free to explore my', 'سنة، وبحب أعمل تطبيقات. اتعلمت كتير في الكلية ولوحدي، وخلصت كذا مشروع. لسه بدرس، ومتحمس أبدأ مشواري المهني بتدريب. عايز تعرف أكتر؟ بص على')} <a href="#projects">${tr('works', 'شغلي')}..</a> ✒️</p></div>
    <div class="meta"><div><p><i></i>${tr('open to internships.', 'متاح للتدريب.')}</p><p>${I.pin}${tr('Egypt / Cairo.', 'مصر / القاهرة.')} <b id="clock"></b></p>
      <div class="soc"><a href="mailto:${EMAIL}" data-tip="Email" aria-label="Email">${I.mail}</a><a href="${LINKEDIN}" ${ext} data-tip="LinkedIn" aria-label="LinkedIn">${I.linkedin}</a><a href="${GH}" ${ext} data-tip="GitHub" aria-label="GitHub">${I.github}</a></div></div>
      <a class="say" href="#contact"><span>${tr('Say hi ->', 'قل مرحبًا')}</span>${I.face}</a></div></header>
    <div class="rule" aria-hidden="true"></div>
    <nav aria-label="${tr('Pages', 'الصفحات')}">${NAV.map(([id, t, c]) => `<a href="#${id}" style="--c:${c}"${id === sect ? ' aria-current="page"' : ''}>${L(t)} ${I[id]}</a>`).join('')}<span aria-hidden="true">${tr('⟵ Select Pages', '⟵ اختر صفحة')}</span></nav>
    <section class="page">${r.startsWith('p/') ? PAGES.project(r.slice(2)) : PAGES[r]()}</section>
    <footer><span>${NOW.getFullYear()} © Adam Ahmed</span><span>${tr('Design inspired by', 'التصميم مستوحى من')} <a href="https://omar11.sa" ${ext}>omar11.sa</a></span></footer></main>${ui.cmd !== null ? cmdBox() : ''}`;
  bars.length ? paint() : runSort();
  drawMonth(); drawDeck();
  $$('.desc p').forEach(p => { const h = parseFloat(getComputedStyle(p).lineHeight) || 21; p.style.setProperty('--t', Math.max(.6, (p.scrollHeight / h - 2) * 1.1) + 's'); });
  if (!matchMedia('(hover:hover)').matches && 'IntersectionObserver' in window) { // no mouse: the card in the middle of the screen plays its hover
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('play', e.isIntersecting)), {rootMargin: '-30% 0px -45% 0px'});
    $$('.card').forEach(c => io.observe(c)); ends.push(() => io.disconnect());
  }
  AFTER.forEach(f => f());
}
function drawDeck() {
  if (!$('#deck')) return; const n = CERTS.length;
  $$('#deck button').forEach((b, i) => { const p = (i - ui.deck + n) % n; b.dataset.pos = p; b.tabIndex = p ? -1 : 0; });
  const c = CERTS[ui.deck]; $('#dkt').innerHTML = `<b>${L(c.t)}</b><span>${c.by}</span>`;
}
function scramble() { // project names shuffle into place when the page turns
  if (CALM) return; const C = '<>/{}[]=+*#?';
  $$('.card h3 a').forEach(el => { const t = el.textContent; let n = 0; const id = setInterval(() => { el.textContent = ++n > 12 ? t : [...t].map((c, i) => i < n * t.length / 12 || c === ' ' ? c : C[Math.random() * C.length | 0]).join(''); if (n > 12) clearInterval(id); }, 28); });
}
function turn(d) {
  const n = pagesOf(PROJECTS.filter(p => !ui.filter || p.lang === ui.filter), !ui.filter).length; if (ui.page + d < 0 || ui.page + d >= n) return;
  ui.page += d; ui.dir = d; const y = $('.grid').getBoundingClientRect().top; render(); ui.dir = 0; scramble();
  scrollBy(0, $('.grid').getBoundingClientRect().top - y); ($(`[data-go="${d}"]:not(:disabled)`) || $('[data-go]:not(:disabled)'))?.focus({preventScroll: true});
}

/* ---------- the sorting bar ---------- */
let bars = [], steps = [], done = 0, t0 = 0, timer = 0;
const paint = (hot = []) => {
  const box = $('.rule'); if (!box) return;
  if (box.children.length !== bars.length) box.innerHTML = '<b></b>'.repeat(bars.length);
  bars.forEach((v, i) => { const s = box.children[i].style; s.height = 12 + v * 88 + '%'; s.background = hot.includes(i) ? 'var(--txt)' : `color-mix(in oklab,var(--acc) ${Math.round(v * 100)}%,var(--line2))`; });
};
const swapIn = (a, log) => (i, j) => { [a[i], a[j]] = [a[j], a[i]]; log.push([i, j]); };
const ALGOS = [
  ['Quick Sort', (a, sw) => { const go = (lo, hi) => { if (lo >= hi) return; let p = lo; for (let i = lo; i < hi; i++) if (a[i] < a[hi]) { if (i !== p) sw(i, p); p++; } if (p !== hi) sw(p, hi); go(lo, p - 1); go(p + 1, hi); }; go(0, a.length - 1); }],
  ['Heap Sort', (a, sw) => { const down = (i, n) => { for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < n && a[c] > a[m]) m = c; if (m === i) return; sw(i, m); i = m; } }; for (let i = a.length >> 1; i >= 0; i--) down(i, a.length); for (let n = a.length - 1; n; n--) { sw(0, n); down(0, n); } }],
  ['Shell Sort', (a, sw) => { for (let g = a.length >> 1; g; g >>= 1) for (let i = g; i < a.length; i++) for (let j = i; j >= g && a[j - g] > a[j]; j -= g) sw(j, j - g); }],
  ['Bubble Sort', (a, sw) => { for (let n = a.length - 1; n; n--) for (let i = 0; i < n; i++) if (a[i] > a[i + 1]) sw(i, i + 1); }]
];
function runSort() {
  clearInterval(timer); const n = 64; bars = Array.from({length: n}, (_, i) => i / (n - 1));
  for (let i = n - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [bars[i], bars[j]] = [bars[j], bars[i]]; }
  const a = [...bars]; steps = []; done = 0; ALGOS[algo][1](a, swapIn(a, steps));
  t0 = performance.now(); const pace = 6; // milliseconds for each swap
  const tick = () => {
    const want = CALM ? steps.length : Math.min(steps.length, Math.floor((performance.now() - t0 - 350) / pace)); let last = [];
    while (done < want) { last = steps[done++]; const [i, j] = last; [bars[i], bars[j]] = [bars[j], bars[i]]; }
    paint(done < steps.length ? last : []); if (done >= steps.length) clearInterval(timer);
  };
  tick(); if (!CALM) timer = setInterval(tick, 30);
}

/* ---------- picture viewer ---------- */
let shots = [], shot = 0;
function zoom(list, i) { shots = list; shot = i; drawZoom(); const d = $('#zoom'); if (!d.open) d.showModal(); }
const drawZoom = () => { $('#zoom').innerHTML = `<div dir="ltr">${shots[shot]}${shots.length > 1 ? `<button data-shot="-1" aria-label="Previous">${I.left}</button><button data-shot="1" aria-label="Next">${I.right}</button>` : ''}<button data-shot="0" aria-label="Close">${I.x}</button></div>`; };

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const icon = e.target.closest('.card .tool'); if (icon) { if (matchMedia('(hover:hover)').matches) icon.closest('.card').querySelector('h3 a').click(); return; }
  if (e.target.id === 'zoom') return e.target.close();
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (moreClicks(d, b)) return;
  if ('view' in d) { ui.view = d.view; render(); $(`[data-view="${d.view}"]`).focus({preventScroll: true}); }
  else if ('filter' in d) { ui.filter = d.filter; ui.page = 0; render(); $(`[data-filter="${CSS.escape(ui.filter)}"]`)?.focus({preventScroll: true}); }
  else if ('go' in d) turn(+d.go);
  else if ('more' in d) { ui.feed += 3; const y = scrollY; render(); scrollTo(0, y); }
  else if ('sort' in d) runSort();
  else if ('lang' in d) { lang = lang === 'ar' ? 'en' : 'ar'; save(); render(); $('[data-lang]').focus({preventScroll: true}); }
  else if ('mode' in d) { theme = theme === 'light' ? 'dark' : 'light'; save(); render(); $('[data-mode]').focus({preventScroll: true}); }
  else if ('pick' in d) { q.pick = +d.pick; if (q.pick === QUIZ[q.i][2]) q.score++; render(); $('.next').focus({preventScroll: true}); }
  else if ('quiz' in d) { q = d.quiz === 'next' ? {i: q.i + 1, score: q.score, pick: null} : {i: 0, score: 0, pick: null}; render(); $('.qz button').focus({preventScroll: true}); }
  else if ('play' in d) playYears();
  else if ('role' in d) { const r = ROLES.find(r => r.id === d.role); ui.month = Math.round((Math.max(T0, M(...r.from)) + Math.min(T1, M(...r.to))) / 2); drawMonth(); }
  else if ('deck' in d) { ui.deck = (ui.deck + +d.deck + CERTS.length) % CERTS.length; drawDeck(); }
  else if ('cert' in d) { if (+d.cert === ui.deck) zoom(CERTS.map(certFace), ui.deck); else { ui.deck = +d.cert; drawDeck(); } }
  else if ('zoom' in d) { const l = $$('[data-zoom]'); zoom(l.map(x => `<img src="${x.dataset.zoom}" alt="${x.firstChild.alt}">`), l.indexOf(b)); }
  else if ('shot' in d) { if (d.shot === '0') $('#zoom').close(); else { shot = (shot + +d.shot + shots.length) % shots.length; drawZoom(); $(`#zoom [data-shot="${d.shot}"]`).focus(); } }
  else if ('mail' in d) { try { await navigator.clipboard.writeText(EMAIL); $('#mailmsg').textContent = tr('Copied', 'تم النسخ'); } catch { getSelection().selectAllChildren(b); } }
});
document.addEventListener('input', e => { if (e.target.id === 'scrub') { if (playing) playYears(); ui.month = T0 + +e.target.value; drawMonth(); } else if (e.target.id === 'cmdi') { ui.cmd = e.target.value; $('#cmdl').innerHTML = cmdList(); } });
document.addEventListener('pointerover', e => {
  const c = e.target.closest?.('[data-tip2]'), t = $('#tip'); t.hidden = !c; if (!c) return;
  t.textContent = c.dataset.tip2; t.dir = lang === 'ar' ? 'rtl' : 'ltr'; const r = c.getBoundingClientRect(), w = t.offsetWidth;
  t.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; t.style.top = r.top - t.offsetHeight - 8 + 'px';
});
addEventListener('scroll', () => { $('#tip').hidden = true; }, {passive: true});
let sx = null, sy = 0; // swipe between project pages
document.addEventListener('touchstart', e => { sx = e.target.closest('.grid') ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, {passive: true});
document.addEventListener('touchend', e => { if (sx === null) return; const x = e.changedTouches[0].clientX - sx, y = e.changedTouches[0].clientY - sy; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) turn((x < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1)); });
const jump = () => { render(); scrollTo(0, 0); };
addEventListener('hashchange', () => { document.startViewTransition && !CALM ? document.startViewTransition(jump) : jump(); });
