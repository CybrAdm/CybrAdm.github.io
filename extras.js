/* The extras: things that move, things computed from the data, and the small pages. app.js calls AFTER once per render. */
const AFTER = [];

/* ---------- look ---------- */
function playIntro() { // the logo draws itself once per visit
  if (CALM || sessionStorage.getItem('seen')) return; sessionStorage.setItem('seen', 1);
  const d = document.createElement('div'); d.id = 'intro'; d.innerHTML = logo; document.body.append(d); setTimeout(() => d.remove(), 1900);
}
// light and tilt follow the mouse on the cards
AFTER.push(() => hear($('#site'), 'pointermove', e => {
  const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  if (!CALM) { c.style.setProperty('--rx', (.5 - y) * 9 + 'deg'); c.style.setProperty('--ry', (x - .5) * 9 + 'deg'); }
}));
AFTER.push(() => { // sections rise into place on the way down
  if (CALM) return; const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
  $$('.card,.heat,.mon,.acc details,.two>div>*,.tm,.shots,.panel').forEach(x => { x.classList.add('rv'); io.observe(x); }); ends.push(() => io.disconnect());
});
const mouse = {x: -999, y: -999};
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, {passive: true});
function backdrop() { // a net of dots that reaches for the mouse
  const cv = $('#bg'), c = cv.getContext('2d'); let w, h, pts = [], last = 0;
  const draw = now => {
    if (!CALM) { requestAnimationFrame(draw); if (now - last < 33) return; last = now; }
    if (w !== innerWidth || h !== innerHeight) { w = cv.width = innerWidth; h = cv.height = innerHeight; pts = Array.from({length: Math.min(60, w * h / 18000)}, () => ({x: Math.random() * w, y: Math.random() * h, a: Math.random() * .5 - .25, b: Math.random() * .5 - .25})); }
    c.clearRect(0, 0, w, h); c.strokeStyle = c.fillStyle = getComputedStyle(root).getPropertyValue('--acc').trim();
    for (const p of pts) {
      p.x = (p.x + p.a + w) % w; p.y = (p.y + p.b + h) % h; c.globalAlpha = .5; c.fillRect(p.x, p.y, 2, 2);
      for (const o of [...pts, mouse]) { const d = Math.hypot(p.x - o.x, p.y - o.y); if (d < 150 && d) { c.globalAlpha = (1 - d / 150) * .28; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(o.x, o.y); c.stroke(); } }
    }
  };
  draw(0); if (CALM) { AFTER.push(() => draw(0)); addEventListener('resize', () => draw(0)); }
}

/* ---------- header ---------- */
AFTER.push(() => {
  const el = $('#typed'), w = lang === 'ar' ? ['تطبيقات موبايل', 'برامج لسطح المكتب', 'تطبيقات ويب', 'قواعد بيانات'] : ['mobile apps', 'desktop apps', 'web apps', 'databases'];
  if (CALM) { el.textContent = w[0]; return; } let i = 0, n = 0, back = false, wait = 0;
  every(75, () => { if (wait) return wait--; n += back ? -1 : 1; el.textContent = w[i].slice(0, n); if (!back && n === w[i].length) { back = true; wait = 18; } else if (back && !n) { back = false; i = (i + 1) % w.length; wait = 3; } });
});
AFTER.push(() => { // his age, counting: whole years plus how far he is between two birthdays
  const el = $('#age'), [y, m, d] = BORN, now = new Date(), day = n => new Date(n, m - 1, d).getTime();
  const last = now.getTime() >= day(now.getFullYear()) ? now.getFullYear() : now.getFullYear() - 1, from = day(last), len = day(last + 1) - from;
  const f = () => { el.textContent = (last - y + (Date.now() - from) / len).toFixed(9); };
  f(); if (!CALM) every(40, () => { if (el.offsetParent) f(); });
});
AFTER.push(() => { const f = () => { $('#clock').textContent = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit'}).format(new Date()); }; f(); every(10000, f); });
const stats = () => `<div class="stats">${[[PROJECTS.length, ['projects', 'مشاريع']], [5, ['languages', 'لغات']], [TOTAL, ['contributions this year', 'مساهمة هذا العام']], [ROLES.filter(r => r.kind === 'vol').length, ['volunteer teams', 'فرق تطوعية']]].map(([n, t]) => `<div><b data-n="${n}">${n}</b><span>${L(t)}</span></div>`).join('')}</div>`;
let counted = false; // the numbers count up once, not on every click
AFTER.push(() => { const l = $$('.stats b'); if (!l.length || CALM || counted) return; counted = true; const a = performance.now(); every(30, () => { const p = Math.min(1, (performance.now() - a) / 900); l.forEach(b => { b.textContent = Math.round(b.dataset.n * (1 - (1 - p) ** 3)); }); }); });

/* ---------- projects ---------- */
AFTER.push(() => hear($('#site'), 'pointerover', e => { // the pictures of a project take turns on its card
  const c = e.target.closest('.card'); if (!c || c.dataset.run) return; const p = PROJECTS.find(x => x.id === c.dataset.id), im = c.querySelector('.band img'); if (!im || p.img.length < 2) return;
  c.dataset.run = 1; let i = 0; const t = setInterval(() => { i = (i + 1) % p.img.length; im.src = `img/${p.img[i]}.webp`; }, 1100), end = () => { clearInterval(t); im.src = `img/${p.img[0]}.webp`; delete c.dataset.run; };
  c.addEventListener('pointerleave', end, {once: true}); ends.push(() => clearInterval(t));
}));
function fitRows() { // how far each description in the list has to slide to show its end
  $$('.sl').forEach(s => { const far = s.firstChild.offsetWidth - s.clientWidth, long = far > 0; s.classList.toggle('long', long); if (long) { s.style.setProperty('--d', (lang === 'ar' ? 1 : -1) * (far + 30) + 'px'); s.style.setProperty('--t', (far + 30) / 130 + 's'); } });
}
AFTER.push(fitRows); addEventListener('resize', fitRows); document.fonts.ready.then(fitRows); document.fonts.addEventListener('loadingdone', fitRows);
const flow = id => `<ol class="flow" aria-label="${tr('How it works', 'كيف يعمل')}">${FLOW[id].map((s, i) => `<li style="--i:${i}"><i>${i + 1}</i>${L(s)}</li>`).join('')}</ol>`;
const WORDS = /\b(def|return|if|else|for|while|break|continue|not|and|or|any|in|void|int|float|bool|double|final|const|new|super|SELECT|INTO|FROM|WHERE|AND|IS|NOT|NULL|THEN|END|IF|RETURN|True|False|true|false|null)\b/g;
const colours = s => s.split(/("""[\s\S]*?"""|"[^"\n]*")/).map((x, i) => i % 2 ? `<em>${esc(x)}</em>` : esc(x).replace(WORDS, '<b>$1</b>')).join('');
const codeBox = id => { const [file, what, code] = CODES[id]; return `<div class="cd"><h3>${tr('A piece of the code', 'جزء من الكود')}</h3><p>${L(what)}</p><div class="code" dir="ltr"><p>${file.split(/\/blob\/\w+\//)[1]}</p><pre tabindex="0">${colours(code)}</pre><a href="${GH}${file}" ${ext}>${tr('See it on GitHub', 'شاهده على GitHub')}</a></div></div>`; };
const similar = p => { const l = PROJECTS.filter(o => o !== p).map(o => [o, o.stack.filter(s => p.stack.includes(s)).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 3); return l.length ? `<div class="like"><h3>${tr('Built with the same tools', 'بُنيت بالأدوات نفسها')}</h3><div>${l.map(([o]) => `<a href="#p/${o.id}">${band(o)}<b>${o.name}</b><span>${cpp(o.stack.filter(s => p.stack.includes(s)).join(', '))}</span></a>`).join('')}</div></div>` : ''; };

/* ---------- activity ---------- */
function facts() {
  const mon = {}, week = Array(7).fill(0); let best = 0, run = 0, long = 0;
  CONTRIB.forEach((n, i) => { const d = dayAt(i), m = M(d.getUTCFullYear(), d.getUTCMonth() + 1); mon[m] = (mon[m] || 0) + n; week[d.getUTCDay()] += n; if (n >= CONTRIB[best]) best = i; run = n ? run + 1 : 0; long = Math.max(long, run); });
  const [m, most] = Object.entries(mon).sort((a, b) => b[1] - a[1])[0], wd = week.indexOf(Math.max(...week)), active = CONTRIB.filter(Boolean).length;
  const days = [['Sunday', 'الأحد'], ['Monday', 'الاثنين'], ['Tuesday', 'الثلاثاء'], ['Wednesday', 'الأربعاء'], ['Thursday', 'الخميس'], ['Friday', 'الجمعة'], ['Saturday', 'السبت']];
  const daysAr = n => n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : n < 11 ? `${n} أيام` : `${n} يومًا`;
  return `<div class="facts">${[[tr('Busiest day', 'أكثر يوم'), dayName(dayAt(best)), times(CONTRIB[best])], [tr('Busiest month', 'أكثر شهر'), tr(FULL[m % 12], MONTHS[m % 12][1]), times(most)], [tr('Favourite weekday', 'اليوم المفضل'), L(days[wd]), times(week[wd])], [tr('Longest streak', 'أطول سلسلة'), tr(`${long} days`, daysAr(long)), tr(`${active} active days in total`, `أيام النشاط: ${active}`)]].map(([a, b, c]) => `<div><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join('')}</div>`;
}
const langBar = () => { const l = [['Python', DOT.Python], ['Flutter', DOT.Dart], ['C++', DOT['C++']], ['Java', DOT.Java]].map(([n, c]) => [n, c, PROJECTS.filter(p => p.lang === n).length]); return `<div class="lb"><div>${l.map(([, c, k]) => `<i style="flex:${k};background:${c}"></i>`).join('')}</div><p>${l.map(([n, c, k]) => `<span style="--d:${c}">${cpp(n)} <b>${k}</b></span>`).join('')}</p></div>`; };

/* ---------- about and contact ---------- */
const degree = () => { const a = M(2025, 8), b = M(2029, 7), t = M(NOW.getFullYear(), NOW.getMonth() + 1), p = Math.round(Math.max(0, Math.min(1, (t - a) / (b - a + 1))) * 100); return `<div class="deg"><p><span>2025</span><b>${tr(`${p}% of the way to graduation`, `${p}% من الطريق إلى التخرج`)}</b><span>2029</span></p><div><i style="width:${p}%"></i></div></div>`; };
const quotes = () => `<div class="quotes"><h2><s>#</s> <i>${tr('What', 'ماذا')}</i> ${tr('teammates say', 'يقول زملائي')} 💬</h2><div>${QUOTES.map(x => `<blockquote><p>${L(x.text)}</p><footer><b>${L(x.name)}</b><span>${tr('Teammate on', x.she ? 'زميلة في' : 'زميل في')} ${PROJECTS.find(p => p.id === x.id).name}${x.more ? tr(` and ${x.more} more projects`, ` و${x.more} مشاريع أخرى`) : ''}</span>${x.ok ? '' : `<span class="todo">${tr('Draft: waiting for their OK', 'مسودة: بانتظار الموافقة')}</span>`}</footer></blockquote>`).join('')}</div></div>`;
const mailForm = () => `<form class="mf" id="mf"><label>${tr('Your name', 'اسمك')}<input name="n" autocomplete="name" required></label><label>${tr('It’s about', 'الموضوع')}<select name="r">${[tr('An internship', 'تدريب'), tr('A project', 'مشروع'), tr('Just saying hi', 'تحية')].map(o => `<option>${o}</option>`).join('')}</select></label><label class="w">${tr('Message', 'الرسالة')}<textarea name="m" rows="4" required></textarea></label><button class="btn" type="submit">${tr('Open it in my email app', 'افتحها في تطبيق البريد')}</button></form>`;

/* ---------- small pages ---------- */
PAGES.fast = () => { const p = PROJECTS[0]; return `<div class="fast"><div class="f1"><h2>${tr('Adam in 30 seconds', 'آدم في 30 ثانية')} ⚡</h2><p>${tr('I study software engineering, and I led the team on seven of my nine projects. I’m looking for an internship, in Cairo or remote.', 'أدرس هندسة البرمجيات، وقدت الفريق في سبعة من مشاريعي التسعة. أبحث عن تدريب في القاهرة أو عن بُعد.')}</p><div class="btns"><a class="btn" href="mailto:${EMAIL}">${tr('Email me', 'راسلني')}</a><a class="btn alt" href="cv/Adam-Ahmed-CV.pdf" download>${tr('Download CV', 'السيرة الذاتية')}</a></div></div>
  <a class="f2" href="${p.links[0][1]}" ${ext}><img src="img/cyber-dashboard.webp" alt=""><b>${tr('Best project: CyberAware', 'أفضل مشروع: CyberAware')}</b><span>${tr('Try the live demo', 'جرّب النسخة الحية')} ${I.out}</span></a>
  <div class="f3"><b>3.65</b><span>${tr('CGPA, Ain Shams University', 'معدل تراكمي، جامعة عين شمس')}</span></div><div class="f3"><b>6.5</b><span>IELTS Academic</span></div><div class="f3"><b>${PROJECTS.length}</b><span>${tr('finished projects', 'مشاريع مكتملة')}</span></div><div class="f4"><span class="tech">${['Python', 'Flutter', 'C++', 'Java', 'PostgreSQL'].map(tool).join('')}</span><span>${cpp('Python, Flutter, C++, Java, SQL')}</span></div></div>`; };
PAGES.oops = () => `<div class="oops"><b>404</b><p>${tr('This page hasn’t been sorted yet.', 'هذه الصفحة لم تُرتب بعد.')}</p><div class="btns"><button class="btn" data-sort>${tr('Sort the bar', 'رتّب الشريط')}</button><a class="btn alt" href="#projects">${tr('Back to my projects', 'العودة إلى مشاريعي')}</a></div></div>`;

/* ---------- search, Ctrl K ---------- */
const finds = () => { const s = ui.cmd.toLowerCase(); return [...PROJECTS.map(p => [p.name, '#p/' + p.id, p.stack.join(' ')]), ...NAV.map(n => [L(n[1]), '#' + n[0], n[1].join(' ')])].filter(x => (x[0] + ' ' + x[2]).toLowerCase().includes(s)).slice(0, 6); };
const cmdList = () => finds().map(([n, h, x], i) => `<li><a href="${h}"${i ? '' : ' class="first"'}>${n}<span>${h.startsWith('#p/') ? x : tr('Page', 'صفحة')}</span></a></li>`).join('') || `<li><p>${tr('Nothing found', 'لا نتائج')}</p></li>`;
const cmdBox = () => `<div class="cmdw"><div class="cmd" role="dialog" aria-modal="true" aria-label="${tr('Search', 'بحث')}"><label>${I.find}<input id="cmdi" value="${esc(ui.cmd)}" placeholder="${tr('Flutter, Java, About', 'Flutter أو Java أو عني')}" autocomplete="off" aria-label="${tr('Search', 'بحث')}"><button data-cmd="close" aria-label="${tr('Close', 'إغلاق')}">${I.x}</button></label><ul id="cmdl">${cmdList()}</ul></div></div>`;
function search(open) { ui.cmd = open ? '' : null; const y = scrollY; render(); scrollTo(0, y); $(open ? '#cmdi' : '[data-cmd]').focus({preventScroll: true}); }

/* ---------- the surprise behind the logo ---------- */
function burst() {
  if (CALM) return; const r = $('.ava').getBoundingClientRect(), n = Object.keys(ICONS);
  for (let i = 0; i < 44; i++) { const e = document.createElement('i'), k = n[i % n.length], a = Math.random() * 6.28, d = 160 + Math.random() * 420; e.className = 'bit'; e.innerHTML = brand(k); e.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;color:${ICONS[k][2] || ICONS[k][0]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.random() * 720 - 360}deg`; document.body.append(e); setTimeout(() => e.remove(), 1700); }
  runSort();
}

/* ---------- events ---------- */
function moreClicks(d, b) {
  if ('algo' in d) { algo = (algo + 1) % ALGOS.length; save(); b.textContent = ALGOS[algo][0]; runSort(); }
  else if ('ava' in d) { if (++ui.taps % 5 === 0) burst(); else if (route() !== 'projects') location.hash = '#projects'; }
  else if ('fast' in d) location.hash = '#fast';
  else if ('flip' in d) b.classList.toggle('on');
  else if ('list' in d) { ui.list = !ui.list; render(); $('[data-list]').focus({preventScroll: true}); }
  else if ('share' in d) { const u = location.href; if (navigator.share && matchMedia('(pointer:coarse)').matches) navigator.share({url: u, title: document.title}).catch(() => {}); else navigator.clipboard.writeText(u).then(() => { b.textContent = tr('Link copied', 'نُسخ الرابط'); }, () => prompt('', u)); }
  else if ('cmd' in d) search(d.cmd !== 'close');
  else return false; return true;
}
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search(true); }
  else if (e.key === 'Escape' && ui.cmd !== null) search(false);
  else if (e.key === 'Enter' && e.target.id === 'cmdi') { const f = finds()[0]; if (f) { ui.cmd = null; if (location.hash === f[1]) render(); else location.hash = f[1]; } }
});
document.addEventListener('click', e => { const a = e.target.closest('.cmd a'); if (a) { ui.cmd = null; if (a.getAttribute('href') === location.hash) render(); } else if (e.target.className === 'cmdw') search(false); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.r.value)}&body=${encodeURIComponent(f.m.value + '\n\n' + f.n.value)}`; });

backdrop(); render(); playIntro();
