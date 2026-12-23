{
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const catOf = Object.fromEntries(CATS.map(c => [c.id, c]));
  const safe = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  /* ---------- 설정과 바구니 ---------- */
  const STACKS = {
    react: ['React + Tailwind CSS', 'React + TypeScript + Tailwind CSS', ['컴포넌트 하나로 만들고 텍스트와 이벤트 핸들러는 props로 받는다', '꼭 필요하지 않으면 애니메이션 라이브러리 없이 CSS와 Web Animations API로 구현한다']],
    next: ['Next.js + shadcn/ui', 'Next.js(App Router) + Tailwind CSS + shadcn/ui', ['상호작용이 있는 부분만 클라이언트 컴포넌트로 나눈다', 'shadcn/ui에 있는 부품은 그대로 가져와 스타일만 맞춘다']],
    html: ['HTML + CSS + JS', '순수 HTML, CSS, JavaScript', ['라이브러리 없이 파일 하나로 바로 열리게 만든다', '색과 반경, 시간은 CSS 변수로 묶는다']],
    vue: ['Vue 3', 'Vue 3 + TypeScript(script setup)', ['단일 파일 컴포넌트로 만들고 값은 v-model로 연결한다']],
    svelte: ['Svelte 5', 'Svelte 5 + TypeScript', ['단일 컴포넌트로 만들고 상태는 $state, 전환은 svelte/transition을 우선 쓴다']],
    rn: ['React Native', 'React Native(Expo) + TypeScript', ['움직임은 Reanimated, 손동작은 Gesture Handler로 구현한다', '호버나 :active 같은 웹 용어는 눌림 상태와 제스처로 바꿔 해석한다']],
    flutter: ['Flutter', 'Flutter(Material 3)', ['위젯 하나로 분리하고 AnimationController는 dispose에서 정리한다', 'px, :active, clip-path 같은 웹 용어는 Flutter에 맞는 표현으로 바꿔 해석한다']],
    swift: ['SwiftUI', 'SwiftUI(iOS 17 이상)', ['재사용할 수 있는 View로 분리하고 미리보기를 함께 만든다', 'px, :active, clip-path 같은 웹 용어는 SwiftUI에 맞는 표현으로 바꿔 해석한다']]
  };
  const COLORS = [['#2340e0', '코발트'], ['#d32c22', '토마토'], ['#f0a800', '겨자'], ['#0f8f6f', '청록'], ['#d6336c', '진분홍'], ['#1d1216', '먹색']];
  const SPEEDS = [[400, '느긋하게'], [250, '보통'], [150, '빠르게']];
  const BASE = { stack: 'react', color: '#2340e0', radius: 12, speed: 250, code: false, still: matchMedia('(prefers-reduced-motion:reduce)').matches };
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 막혀 있어도 화면은 그대로 동작 */ } };
  let S = { ...BASE, ...load('danchu-style', {}) };
  if (!STACKS[S.stack]) S.stack = 'react';
  if (!/^#[0-9a-f]{6}$/i.test(S.color)) S.color = BASE.color;
  let bag = load('danchu-bag', []).filter(id => byId[id]);

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = c => c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  const inkOn = c => { const l = lum(c); return 1.05 / (l + .05) >= (l + .05) / (lum([20, 13, 16]) + .05) ? '#ffffff' : '#140d10'; };
  const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

  function paint() {
    const c = rgb(S.color), up = lum(c) > .3 ? c : c.map(v => v + (255 - v) * .48);
    const set = (k, v) => root.style.setProperty(k, v);
    set('--a', S.color); set('--a2', hex(up)); set('--ai1', inkOn(c)); set('--ai2', inkOn(up));
    set('--r', S.radius + 'px'); set('--t', S.speed + 'ms');
    root.classList.toggle('still', S.still);
    $('stack').value = S.stack; $('radius').value = S.radius; $('radiusOut').textContent = S.radius ? S.radius + 'px' : '각지게';
    $('withCode').checked = S.code; $('still').checked = S.still;
    $('sw').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === S.color));
    $('speed').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.speed));
  }
  const change = o => { S = { ...S, ...o }; keep('danchu-style', S); paint(); if (now) fillBig(); };

  /* ---------- 프롬프트 만들기 ---------- */
  const native = () => ['rn', 'flutter', 'swift'].includes(S.stack);
  const styleLines = own => own
    ? ['색과 모서리, 그림자는 위에 적은 값을 그대로 쓴다', `버튼과 상태가 바뀌는 시간은 ${S.speed}ms를 기준으로 한다`]
    : [`강조색은 ${S.color}, 그 위에 올라가는 글자는 ${inkOn(rgb(S.color))}`, `모서리 반경은 ${S.radius}px, 기본 전환 시간은 ${S.speed}ms`, '라이트 모드와 다크 모드 모두 글자 대비 4.5:1 이상을 지킨다'];
  const rules = () => [
    native() ? '스크린 리더가 읽을 이름과 역할, 현재 상태를 지정한다' : '키보드만으로 같은 동작을 할 수 있고 포커스 표시가 또렷하다',
    `터치 영역은 최소 44${native() ? '' : 'px'}, 폭 375${native() ? '' : 'px'} 화면에서도 넘치지 않는다`,
    native() ? '기기에서 동작 줄이기를 켜면 움직임을 페이드로 바꾼다' : 'prefers-reduced-motion이 켜져 있으면 움직임을 페이드로 바꾸거나 없앤다',
    ...STACKS[S.stack][2]
  ];
  const ul = a => a.map(x => '- ' + x).join('\n');
  const promptOf = (it, code = S.code) => `${STACKS[S.stack][1]}로 아래 UI를 만들어줘.

이름: ${it.t} (${it.e})
쓰임: ${it.u}

동작과 모양
${ul(it.p)}

스타일 값
${ul(styleLines(it.own))}

꼭 지킬 것
${ul(rules())}${code ? `\n\n참고 코드 (이 동작과 느낌을 그대로 살려서 옮겨줘)\n\`\`\`html\n${codeOf(it)}\n\`\`\`` : ''}`;

  const bagPrompt = () => {
    const what = $('project').value.trim();
    return `${STACKS[S.stack][1]}로 화면을 만들어줘.

만들 화면: ${what || '아래 UI를 모두 자연스럽게 쓰는 한 화면. 어울리는 서비스 주제를 하나 정해서 시작해줘'}

이 화면에 들어갈 UI ${bag.length}가지
${bag.map((id, n) => { const it = byId[id]; return `\n${n + 1}. ${it.t} (${it.e})\n쓰임: ${it.u}\n${ul(it.p)}`; }).join('\n')}

모든 UI에 똑같이 적용할 스타일 값
${ul(styleLines(false))}

꼭 지킬 것
- 위 UI를 따로 늘어놓지 말고, 사용자가 이 화면에서 하려는 일의 순서에 맞춰 배치한다
- 한 화면에서 크게 움직이는 요소는 하나만 두고 나머지는 차분하게 받쳐 준다
${ul(rules())}${S.code ? bag.map(id => `\n\n참고 코드: ${byId[id].t}\n\`\`\`html\n${codeOf(byId[id])}\n\`\`\``).join('') : ''}`;
  };

  /* ---------- 견본 CSS와 코드 ---------- */
  // @keyframes는 중첩할 수 없어서 밖으로 빼고, 나머지는 .d-이름 안에 넣는다
  function split(css = '') {
    let out = '', frames = '', i = 0;
    while (i < css.length) {
      const k = css.indexOf('@keyframes', i);
      if (k < 0) { out += css.slice(i); break; }
      out += css.slice(i, k);
      let j = css.indexOf('{', k) + 1, n = 1;
      while (n && j < css.length) { if (css[j] === '{') n++; if (css[j] === '}') n--; j++; }
      frames += css.slice(k, j) + '\n'; i = j;
    }
    return [out.trim(), frames];
  }
  const cssOf = it => { const [body, frames] = split(it.css); return `.d-${it.id}{\n${body}\n}\n${frames}`; };
  const codeOf = it => `<div class="demo d-${it.id}">
${it.html.trim()}
</div>

<style>
:root{color-scheme:light dark;
  --ac:light-dark(${S.color},${root.style.getPropertyValue('--a2')});--ai:light-dark(${inkOn(rgb(S.color))},${root.style.getPropertyValue('--ai2')});
  --ink:light-dark(#1d1216,#f8eef1);--sub:light-dark(#6a585f,#b9a6ad);--line:light-dark(#e3d9dc,#43333a);
  --st:light-dark(#f5f0f2,#231a1e);--sf:light-dark(#fff,#30252a);--r:${S.radius}px;--t:${S.speed}ms}
${KIT}
${cssOf(it)}</style>
${it.js ? `
<script>
${kit.toString()}
const r = document.querySelector('.d-${it.id}');
(${it.js.toString()})(r, kit(r));
<\/script>` : ''}`;

  const sheet = document.createElement('style');
  sheet.textContent = KIT + '\n.still .demo *,.still .demo *::before,.still .demo *::after{animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important}\n.demo.off *,.demo.off *::before,.demo.off *::after{animation-play-state:paused!important}\n' + ITEMS.map(cssOf).join('\n');
  document.head.append(sheet);

  function mount(stage, it) {
    const d = document.createElement('div');
    d.className = 'demo d-' + it.id;
    d.innerHTML = it.html;
    stage.replaceChildren(d);
    try { it.js?.(d, kit(d)); } catch (e) { console.error('견본 오류', it.id, e); }
  }

  /* ---------- 단추 그림 ---------- */
  const shade = (h, k) => hex(rgb(h).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  function sew({ shape: [kind, n, a], c, h }) {
    let d = '';
    if (kind === 'h') d = 'M50 92C22 74 7 57 7 37 7 21 18 11 31 11c8 0 15 4 19 11 4-7 11-11 19-11 13 0 24 10 24 26 0 20-15 37-43 55z';
    else if (kind === 't') d = 'M20 84C8 76 8 62 18 52L52 18c10-10 24-10 31-1s5 21-5 31L46 81c-8 9-18 9-26 3z';
    else {
      for (let i = 0; i < 144; i++) {
        const t = i / 144 * Math.PI * 2, C = Math.cos(t), N = Math.sin(t);
        const R = kind === 'c' ? 44 : kind === 'f' ? 41 + a * Math.cos(n * t) : 42 / (Math.abs(C) ** n + Math.abs(N) ** n) ** (1 / n);
        d += `${i ? 'L' : 'M'}${(50 + R * C).toFixed(1)} ${(50 + R * N).toFixed(1)}`;
      }
      d += 'z';
    }
    const dark = lum(rgb(c)) < .03, tilt = kind === 't' ? 'rotate(-45 50 50)' : '';
    const hs = h === 4 ? [[41, 41], [59, 41], [41, 59], [59, 59]] : kind === 't' ? [[36, 50], [64, 50]] : [[39, 50], [61, 50]];
    const thread = dark ? '#ffc4d3' : lum(rgb(c)) > .5 ? '#d32c22' : '#fff4ec';
    const sewn = h === 4 ? 'M41 41 59 59M59 41 41 59' : `M${hs[0][0]} 50H${hs[1][0]}`;
    const inner = k => `translate(${50 * (1 - k)} ${50 * (1 - k)}) scale(${k})`;
    return `<svg viewBox="0 0 100 108" aria-hidden="true"><path d="${d}" transform="translate(6 14)" fill="#3a0a1c" opacity=".2"/><path d="${d}" transform="translate(0 7)" fill="${shade(c, dark ? -.5 : -.3)}"/><g class="top"><path d="${d}" fill="${c}"/>${kind === 't'
      ? `<path d="M27 57 58 26" stroke="${shade(c, .3)}" stroke-width="5" stroke-linecap="round" fill="none"/>`
      : `<path d="${d}" transform="${inner(.8)}" fill="${shade(c, dark ? .16 : -.16)}"/><path d="${d}" transform="translate(0 2) ${inner(.76)}" fill="${shade(c, dark ? .05 : .08)}"/><path d="M17 40Q22 22 40 16" stroke="${shade(c, dark ? .4 : .6)}" stroke-width="3.500" stroke-linecap="round" fill="none"/>`}
      <g transform="${tilt}">${hs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.200" fill="${shade(c, dark ? -.8 : -.6)}"/>`).join('')}<path d="${sewn}" stroke="${thread}" stroke-width="3.200" stroke-linecap="round"/></g></g></svg>`;
  }

  /* ---------- 화면 그리기 ---------- */
  $('total').textContent = ITEMS.length;
  $('wall').innerHTML = CATS.map(c => `<a href="#c-${c.id}">${sew(c)}${c.s}</a>`).join('') + `<button type="button" id="any">${sew({ shape: ['f', 4, 7], c: '#e0362c', h: 4 })}아무거나</button>`;
  $('cats').innerHTML = CATS.map(c => `<a href="#c-${c.id}" data-c="${c.id}">${c.t}<span>${ITEMS.filter(i => i.cat === c.id).length}</span></a>`).join('');
  $('none').insertAdjacentHTML('beforebegin', CATS.map(c => `<section id="c-${c.id}"><div class="sec">${sew(c)}<div><h2>${c.t}</h2><p>${c.d}</p></div></div><div class="grid">${ITEMS.filter(i => i.cat === c.id).map(i => `
    <article data-id="${i.id}"><div class="stage"></div><h3><button type="button" data-big>${i.t}</button></h3><p class="en">${i.e}</p><p class="u">${i.u}</p>
    <div class="act"><button class="pill ink" type="button" data-copy>프롬프트 복사</button><button class="pill line" type="button" data-bag aria-pressed="false" aria-label="${i.t} 바구니에 담기">담기</button><button class="ic" type="button" data-re aria-label="${i.t} 다시 재생" title="다시 재생">${I.redo}</button><button class="ic" type="button" data-big aria-label="${i.t} 크게 보기" title="크게 보기">${I.full}</button></div></article>`).join('')}</div></section>`).join(''));
  document.querySelectorAll('[data-close],#bigX').forEach(b => { b.innerHTML = I.x; });
  $('stack').innerHTML = Object.entries(STACKS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('');
  $('sw').innerHTML = COLORS.map(([c, n]) => `<button type="button" data-c="${c}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`).join('') + '<label title="직접 고르기"><input type="color" id="pick" aria-label="강조색 직접 고르기"></label>';
  $('speed').innerHTML = SPEEDS.map(([v, n]) => `<button type="button" data-v="${v}">${n}</button>`).join('');

  const near = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    mount(e.target, byId[e.target.parentNode.dataset.id]);
  }), { rootMargin: '500px 0px' });
  const inView = new IntersectionObserver(es => es.forEach(e => e.target.firstElementChild?.classList.toggle('off', !e.isIntersecting)), { rootMargin: '40px 0px' });
  document.querySelectorAll('article .stage').forEach(s => { near.observe(s); inView.observe(s); });

  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    document.querySelectorAll('#cats a').forEach(a => {
      const on = a.dataset.c === e.target.id.slice(2);
      if (on) { a.setAttribute('aria-current', 'true'); const n = $('cats'); if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: a.offsetLeft - 60, behavior: 'smooth' }); } else a.removeAttribute('aria-current');
    });
  }), { rootMargin: '-140px 0px -70% 0px' });
  document.querySelectorAll('section').forEach(s => spy.observe(s));

  /* ---------- 복사와 알림 ---------- */
  let hush;
  function say(msg) {
    const t = $('toast'); t.textContent = msg;
    try { t.hidePopover(); } catch { /* 처음 여는 경우 */ }
    try { t.showPopover(); } catch { /* 팝오버를 모르는 브라우저 */ }
    clearTimeout(hush); hush = setTimeout(() => { try { t.hidePopover(); } catch { /* 이미 닫힘 */ } }, 2200);
  }
  async function copy(text, msg) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0';
      (document.querySelector('dialog[open]') || document.body).append(a); a.select();
      try { ok = document.execCommand('copy'); } catch { /* 아래에서 알린다 */ }
      a.remove();
    }
    say(ok ? msg : '브라우저가 복사를 막았어요. 크게 보기에서 글을 직접 선택해 주세요');
  }

  /* ---------- 바구니 ---------- */
  function drawBag() {
    keep('danchu-bag', bag);
    $('bagN').textContent = bag.length;
    document.querySelectorAll('article').forEach(a => { const on = bag.includes(a.dataset.id), b = a.querySelector('[data-bag]'); b.setAttribute('aria-pressed', on); b.textContent = on ? '담음' : '담기'; });
    if (now) { const on = bag.includes(now.id); $('bigBag').setAttribute('aria-pressed', on); $('bigBag').textContent = on ? '담음' : '담기'; }
    $('bagHint').textContent = bag.length ? '담은 견본을 한 화면에 어울리게 묶어 프롬프트 하나로 만들어요.' : '아직 비어 있어요. 견본의 담기를 누르면 여기 모이고, 한 번에 합쳐 복사할 수 있어요.';
    $('bagForm').hidden = $('bagGo').hidden = !bag.length;
    $('bagList').innerHTML = bag.map(id => `<li><button type="button" data-open="${id}">${byId[id].t}<small>${catOf[byId[id].cat].t}</small></button><button class="ic" type="button" data-out="${id}" aria-label="${byId[id].t} 빼기">${I.x}</button></li>`).join('');
  }
  const toggleBag = id => { bag = bag.includes(id) ? bag.filter(x => x !== id) : [...bag, id]; drawBag(); };
  $('project').value = load('danchu-project', '');
  $('project').oninput = e => keep('danchu-project', e.target.value);
  $('bagCopy').onclick = () => copy(bagPrompt(), `견본 ${bag.length}개를 합친 프롬프트를 복사했어요`);
  $('bagClear').onclick = () => { bag = []; drawBag(); };
  $('bagList').onclick = e => { const o = e.target.closest('[data-out]'), v = e.target.closest('[data-open]'); if (o) toggleBag(o.dataset.out); if (v) { panel(); location.hash = v.dataset.open; } };

  /* ---------- 옆 패널 ---------- */
  const panels = [[$('stylePanel'), $('styleBtn')], [$('bagPanel'), $('bagBtn')]];
  function panel(which) {
    panels.forEach(([p, b]) => {
      const on = p === which && !p.classList.contains('open'), was = p.classList.contains('open');
      p.classList.toggle('open', on); p.inert = !on; b.setAttribute('aria-expanded', on);
      if (on) p.querySelector('[data-close]').focus({ preventScroll: true }); else if (was && !which) b.focus({ preventScroll: true });
    });
  }
  $('styleBtn').onclick = $('openStyle').onclick = () => panel($('stylePanel'));
  $('bagBtn').onclick = () => panel($('bagPanel'));
  document.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => panel(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented && !$('big').open && panels.some(([p]) => p.classList.contains('open'))) panel();
    if (e.key === '/' && !e.target.closest('input,textarea,select,.demo') && !$('big').open) { e.preventDefault(); $('search').focus(); }
  });
  $('stack').onchange = e => change({ stack: e.target.value });
  $('radius').oninput = e => change({ radius: +e.target.value });
  $('withCode').onchange = e => change({ code: e.target.checked });
  $('still').onchange = e => change({ still: e.target.checked });
  $('speed').onclick = e => { const b = e.target.closest('button'); if (b) change({ speed: +b.dataset.v }); };
  $('sw').onclick = e => { const b = e.target.closest('button'); if (b) change({ color: b.dataset.c }); };
  $('pick').value = S.color;
  $('pick').oninput = e => change({ color: e.target.value });
  $('resetStyle').onclick = () => change(BASE);

  /* ---------- 카드 동작 ---------- */
  $('list').addEventListener('click', e => {
    const a = e.target.closest('article'); if (!a || e.target.closest('.stage')) return;
    const it = byId[a.dataset.id];
    if (e.target.closest('[data-copy]')) copy(promptOf(it), `‘${it.t}’ 프롬프트를 복사했어요`);
    if (e.target.closest('[data-bag]')) toggleBag(it.id);
    if (e.target.closest('[data-re]')) mount(a.querySelector('.stage'), it);
    if (e.target.closest('[data-big]')) location.hash = it.id;
  });
  $('any').onclick = () => { location.hash = ITEMS[Math.floor(Math.random() * ITEMS.length)].id; };

  /* ---------- 검색 ---------- */
  const words = Object.fromEntries(ITEMS.map(i => [i.id, [i.t, i.e, i.u, catOf[i.cat].t, i.k || '', ...i.p].join(' ').toLowerCase()]));
  function find() {
    const v = $('search').value.trim(), ks = v.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    document.querySelectorAll('section').forEach(s => {
      let m = 0;
      s.querySelectorAll('article').forEach(a => { const ok = ks.every(k => words[a.dataset.id].includes(k)); a.hidden = !ok; m += ok; });
      s.hidden = !m; n += m;
    });
    $('none').hidden = n > 0;
    $('none').textContent = `‘${v}’에 맞는 견본이 없어요. ‘버튼’, ‘드래그’, ‘hover’처럼 짧은 말로 찾아보세요.`;
    return n;
  }
  $('search').oninput = () => { find(); if ($('search').value && $('list').getBoundingClientRect().top < 0) $('list').scrollIntoView({ behavior: 'instant' }); };

  /* ---------- 크게 보기 ---------- */
  let now = null, tab = 'p';
  function fillBig() {
    $('bigText').textContent = tab === 'p' ? promptOf(now, false) : codeOf(now);
    $('bigText').className = tab === 'p' ? '' : 'code';
    $('bigCopy').textContent = tab === 'p' ? '프롬프트 복사' : '코드 복사';
    $('bigTabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
  }
  function openBig(it) {
    now = it;
    $('bigT').textContent = it.t; $('bigE').textContent = it.e; $('bigU').textContent = it.u;
    fillBig(); drawBag(); $('bigText').scrollTop = 0;
    if (!$('big').open) $('big').showModal();
    mount($('big').querySelector('.stage'), it);
  }
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (byId[h]) return openBig(byId[h]);
    if ($('big').open) $('big').close();
    if (h.startsWith('c-') && $('search').value) { $('search').value = ''; find(); document.getElementById(h)?.scrollIntoView(); }
  };
  $('big').addEventListener('close', () => {
    const c = now?.cat; now = null; $('big').querySelector('.stage').replaceChildren();
    if (byId[location.hash.slice(1)]) try { history.replaceState(null, '', '#c-' + c); } catch { /* 주소를 못 바꿔도 괜찮다 */ }
  });
  $('big').addEventListener('click', e => { if (e.target === $('big')) $('big').close(); });
  $('bigX').onclick = () => $('big').close();
  $('bigTabs').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.tab; fillBig(); } };
  $('bigCopy').onclick = () => tab === 'p' ? copy(promptOf(now), `‘${now.t}’ 프롬프트를 복사했어요`) : copy(codeOf(now), `‘${now.t}’ 코드를 복사했어요`);
  $('bigBag').onclick = () => toggleBag(now.id);
  $('bigRe').onclick = () => mount($('big').querySelector('.stage'), now);
  const step = d => { location.hash = ITEMS[(ITEMS.indexOf(now) + d + ITEMS.length) % ITEMS.length].id; };
  $('bigPrev').onclick = () => step(-1);
  $('bigNext').onclick = () => step(1);
  addEventListener('hashchange', route);

  /* ---------- 시작 ---------- */
  paint(); drawBag();
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ q: $('search').value }));
  const start = d => { if (d?.q) { $('search').value = d.q; find(); } };
  hot?.ready ? hot.ready(start) : start(hot?.data);
  if (location.hash.startsWith('#c-')) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  else route();
}
