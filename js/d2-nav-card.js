/* ================= 내비게이션 ================= */
add('nav', [
{ id: 'tabs', t: '밑줄이 따라오는 탭', e: 'Animated Underline Tabs', u: '한 화면 안에서 비슷한 내용 서너 묶음을 오갈 때',
  p: ['고른 탭 아래 3px 밑줄이 다음 탭으로 미끄러지며 글자 너비에 맞춰 길이가 변한다', '내용은 이동하는 방향에서 16px 밀려 들어오며 나타난다', 'role="tablist"를 쓰고 좌우 화살표로 옮긴다. Tab 키는 내용으로 넘어간다', '탭이 화면보다 길면 가로로 밀고, 고른 탭이 항상 보이게 스크롤한다'],
  html: `<div class="pn c"><div class="t" role="tablist"><button role="tab">소개</button><button role="tab">준비물 목록</button><button role="tab">후기 24</button><i></i></div><div class="p" role="tabpanel"></div></div>`,
  css: `.c{width:min(320px,92%);overflow:hidden}.t{position:relative;display:flex;padding:0 10px;border-bottom:1px solid var(--line)}.t button{height:50px;padding:0 12px;font-weight:600;color:var(--sub);transition:color var(--t);border-radius:8px}.t [aria-selected=true]{color:var(--ink)}.t i{position:absolute;left:0;bottom:-1px;height:3px;border-radius:2px;background:var(--ac);transition:var(--t) cubic-bezier(.3,1.2,.4,1)}.p{padding:18px 22px;height:118px}`,
  js: (r, { q, qa, T }) => {
    const b = qa('[role=tab]'), say = ['흙을 만지며 화분 하나를 직접 빚어요. 처음이어도 두 시간이면 충분해요.', '앞치마, 편한 옷, 머리끈. 흙과 도구는 모두 준비되어 있어요.', '“손에 힘을 빼는 법을 배웠어요.” 지난달에 온 분이 남긴 말이에요.']; let at = 0;
    const set = (n, move = true) => {
      const d = Math.sign(n - at); at = n;
      b.forEach((x, i) => { x.setAttribute('aria-selected', i === n); x.tabIndex = i === n ? 0 : -1; });
      const i = q('.t i'); i.style.width = b[n].offsetWidth - 24 + 'px'; i.style.transform = `translateX(${b[n].offsetLeft + 12}px)`;
      q('.p').textContent = say[n]; if (move) q('.p').animate([{ transform: `translateX(${d * 16}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: T() * 1.2, easing: 'ease-out' });
    };
    b.forEach((x, i) => { x.onclick = () => set(i); x.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + 3) % 3; set(n); b[n].focus(); } }; });
    set(0, false); document.fonts?.ready.then(() => set(at, false));
  } },

{ id: 'tabbar', t: '하단 탭 바', e: 'Bottom Tab Bar', k: '모바일 네비게이션', u: '모바일 앱에서 핵심 화면 세 개에서 다섯 개를 오갈 때',
  p: ['고른 탭은 아이콘 뒤로 알약 모양 배경이 가운데에서 양옆으로 펼쳐진다', '아이콘은 4px 튀어 올랐다 내려오고 글자는 굵어진다', '아이콘만 두지 않고 이름을 항상 함께 적는다', '아이폰 홈 막대와 겹치지 않게 env(safe-area-inset-bottom)만큼 여백을 준다', '이미 고른 탭을 다시 누르면 화면 맨 위로 올라간다'],
  html: `<div class="v"><h4>홈</h4></div><nav>${[['home', '홈'], ['search', '찾기'], ['bell', '소식'], ['user', '내 정보']].map(([i, t], n) => `<button ${n ? '' : 'aria-current="page"'}><i>${I[i]}</i>${t}</button>`).join('')}</nav>`,
  css: `.v{align-self:center;margin-bottom:70px}h4{font-size:30px}nav{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:2px;padding:8px 10px 14px;background:var(--sf);box-shadow:0 -1px 0 var(--line)}nav button{flex:1;max-width:90px;display:grid;justify-items:center;gap:2px;font-size:13px;color:var(--sub);border-radius:12px}nav i{position:relative;display:grid;place-items:center;width:58px;height:32px}nav i::before{content:"";position:absolute;inset:0;border-radius:16px;background:color-mix(in srgb,var(--ac) 20%,transparent);transform:scaleX(.3);opacity:0;transition:var(--t) cubic-bezier(.3,1.3,.5,1)}nav svg{position:relative;width:23px;height:23px}
[aria-current]{color:var(--ac)!important;font-weight:700}[aria-current] i::before{transform:none;opacity:1}[aria-current] svg{animation:tbar calc(var(--t)*1.6) cubic-bezier(.3,1.5,.5,1)}
@keyframes tbar{40%{transform:translateY(-5px)}}`,
  js: (r, { q, qa, T }) => qa('nav button').forEach(b => { b.onclick = () => { qa('nav button').forEach(x => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'page'); q('h4').textContent = b.textContent; q('h4').animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], T()); }; }) },

{ id: 'burger', t: '화면을 덮는 메뉴', e: 'Fullscreen Menu', k: '햄버거 메뉴', u: '브랜드 사이트에서 메뉴 자체를 인상적으로 보여 줄 때',
  p: ['햄버거 버튼의 세 줄이 X로 모이면서, 버튼 위치에서 강조색 원이 커져 화면을 덮는다', '메뉴 글자는 크게, 아래에서 위로 60ms 간격으로 하나씩 올라온다', '닫을 때는 글자가 먼저 사라지고 원이 버튼으로 다시 줄어든다', '열린 동안 뒤 화면은 스크롤되지 않고 포커스가 메뉴 안에 머문다', 'Esc로 닫힌다'],
  html: `<div class="v"><b>모래내 극장</b><p class="tx">오른쪽 위 메뉴를 눌러 보세요</p></div><nav><a href="#" role="button">상영 시간표</a><a href="#" role="button">이달의 영화</a><a href="#" role="button">찾아오는 길</a></nav><button class="b" aria-label="메뉴" aria-expanded="false"><i></i><i></i><i></i></button>`,
  css: `.v{text-align:center}.v b{font-size:24px}nav{position:absolute;inset:0;display:grid;align-content:center;gap:8px;padding:0 32px;background:var(--ac);color:var(--ai);clip-path:circle(0 at calc(100% - 40px) 40px);visibility:hidden;transition:clip-path calc(var(--t)*2.2) cubic-bezier(.6,0,.2,1),visibility 0s calc(var(--t)*2.2)}a{color:inherit;text-decoration:none;font-size:30px;font-weight:800;line-height:1.4;opacity:0;transform:translateY(24px);transition:var(--t)}a:hover{text-decoration:underline;text-underline-offset:6px}
.b{position:absolute;right:16px;top:16px;width:48px;height:48px;display:grid;place-content:center;gap:6px;border-radius:50%}.b i{width:26px;height:3px;border-radius:2px;background:currentColor;transition:var(--t)}
&.o nav{clip-path:circle(150% at calc(100% - 40px) 40px);visibility:visible;transition-delay:0s}&.o a{opacity:1;transform:none;transition-duration:calc(var(--t)*1.6)}&.o a:nth-child(1){transition-delay:180ms}&.o a:nth-child(2){transition-delay:240ms}&.o a:nth-child(3){transition-delay:300ms}&.o .b{color:var(--ai)}&.o .b i:nth-child(1){transform:translateY(9px) rotate(45deg)}&.o .b i:nth-child(2){transform:scaleX(0)}&.o .b i:nth-child(3){transform:translateY(-9px) rotate(-45deg)}`,
  js: (r, { q, qa, esc }) => { const set = v => { r.classList.toggle('o', v); q('.b').setAttribute('aria-expanded', v); }; q('.b').onclick = () => set(!r.classList.contains('o')); qa('a').forEach(a => { a.onclick = e => { e.preventDefault(); set(false); }; }); esc(() => { const was = r.classList.contains('o'); set(false); return was; }); } },

{ id: 'rail', t: '접히는 사이드바', e: 'Collapsible Sidebar', u: '관리 화면에서 메뉴는 유지하되 작업 공간을 넓히고 싶을 때',
  p: ['펼치면 168px에 아이콘과 이름, 접으면 60px에 아이콘만 남는다', '너비가 줄어드는 동안 아이콘은 제자리에 있고 이름만 옅어진다', '접힌 상태에서는 아이콘에 커서를 올리면 이름이 툴팁으로 나온다', '고른 메뉴 뒤의 배경은 메뉴를 바꿀 때 세로로 미끄러진다', '접힘 상태를 기억해 다음 방문에도 유지한다'],
  html: `<nav><button class="t" aria-label="사이드바 접기">${I.menu}</button><div>${[['home', '첫 화면'], ['bag', '주문'], ['user', '손님'], ['gear', '설정']].map(([i, t], n) => `<button class="m ${n === 1 ? 'o' : ''}" title="${t}">${I[i]}<span>${t}</span></button>`).join('')}<i></i></div></nav><main><b>주문</b><p class="tx">오늘 들어온 주문 14건</p></main>`,
  css: `&{grid-template-columns:auto 1fr;place-items:stretch}nav{width:168px;padding:10px 8px;background:var(--sf);box-shadow:1px 0 0 var(--line);transition:width var(--t) cubic-bezier(.3,1.1,.4,1);overflow:hidden}button{display:flex;align-items:center;gap:14px;width:100%;height:46px;padding:0 12px;border-radius:calc(var(--r)*.8);white-space:nowrap;font-weight:600}.t{width:44px;margin-bottom:6px}.m{position:relative;z-index:1;color:var(--sub)}.m.o{color:var(--ink)}.m span{transition:opacity var(--t)}div{position:relative}
i{--n:1;position:absolute;left:0;right:0;top:0;height:46px;border-radius:calc(var(--r)*.8);background:color-mix(in srgb,var(--ac) 16%,transparent);transform:translateY(calc(var(--n)*46px));transition:transform var(--t) cubic-bezier(.3,1.2,.4,1)}main{padding:22px}main b{font-size:22px}&.c nav{width:60px}&.c span{opacity:0}`,
  js: (r, { q, qa }) => { q('.t').onclick = () => r.classList.toggle('c'); const m = qa('.m'), say = ['오늘 할 일 3개', '오늘 들어온 주문 14건', '이번 달 새 손님 52명', '가게 이름과 영업시간']; m.forEach((b, i) => { b.onclick = () => { m.forEach(x => x.classList.toggle('o', x === b)); q('i').style.setProperty('--n', i); q('main b').textContent = b.title; q('main p').textContent = say[i]; }; }); } },

{ id: 'dropmenu', t: '드롭다운 메뉴', e: 'Dropdown Menu', u: '버튼 하나에 관련 행동 여러 개를 숨겨 둘 때',
  p: ['메뉴는 버튼 바로 아래 8px 거리에서 위쪽을 기준점으로 96%에서 100%로 커지며 나타난다', '행동은 성격별로 묶어 구분선을 긋고, 지우기는 맨 아래 빨간 글씨로 떼어 놓는다', '오른쪽에 단축키를 옅게 적는다', '열리면 첫 항목에 포커스가 가고 위아래 화살표로 움직인다. Esc를 누르면 버튼으로 포커스가 돌아간다', '아래 공간이 부족하면 위로 펼친다'],
  html: `<div class="c"><button class="btn g b" aria-expanded="false" aria-haspopup="menu">여행 계획 ${I.down}</button><ul class="pn" role="menu"><li><button role="menuitem">이름 바꾸기<kbd>F2</kbd></button></li><li><button role="menuitem">사본 만들기<kbd>Ctrl D</kbd></button></li><li class="z"><button role="menuitem">지우기<kbd>Del</kbd></button></li></ul></div>`,
  css: `&{place-items:start center;padding-top:26px}.c{position:relative}.b svg{transition:transform var(--t)}ul{position:absolute;left:0;top:calc(100% + 8px);width:220px;padding:6px;opacity:0;visibility:hidden;transform:scale(.94) translateY(-6px);transform-origin:20% 0;transition:var(--t) cubic-bezier(.2,.9,.3,1)}li button{display:flex;justify-content:space-between;align-items:center;width:100%;height:44px;padding:0 12px;border-radius:calc(var(--r)*.6)}li button:hover,li button:focus{background:var(--st);outline:0}kbd{font:13px/1 inherit;color:var(--sub)}.z{border-top:1px solid var(--line);margin-top:6px;padding-top:6px;color:light-dark(#c4241b,#ff8f85)}
.c.o ul{opacity:1;visibility:visible;transform:none}.c.o .b svg{transform:rotate(180deg)}`,
  js: (r, { q, qa, esc }) => {
    const c = q('.c'), b = q('.b'), m = qa('li button'), set = v => { c.classList.toggle('o', v); b.setAttribute('aria-expanded', v); };
    b.onclick = e => { const v = !c.classList.contains('o'); set(v); if (v && !e.detail) setTimeout(() => m[0].focus(), 30); };
    m.forEach((x, i) => { x.onclick = () => { set(false); b.focus(); }; x.onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); m[(i + d + 3) % 3].focus(); } }; });
    b.onkeydown = e => { if (e.key === 'ArrowDown') { e.preventDefault(); set(true); setTimeout(() => m[0].focus(), 30); } };
    r.addEventListener('click', e => { if (!c.contains(e.target)) set(false); });
    esc(() => { const was = c.classList.contains('o'); set(false); if (was) b.focus(); return was; });
  } },

{ id: 'crumb', t: '줄어드는 경로 표시', e: 'Collapsing Breadcrumb', k: '브레드크럼', u: '폴더나 상품 분류처럼 단계가 깊을 때',
  p: ['단계가 네 개를 넘으면 가운데를 … 버튼으로 줄인다', '…을 누르면 숨은 단계가 그 자리에서 옆으로 펼쳐진다', '마지막 단계는 링크가 아니라 굵은 글자로 두고 aria-current="page"를 붙인다', '좁은 화면에서는 바로 위 단계로 가는 “뒤로” 링크 하나만 남긴다'],
  html: `<div class="c"><nav aria-label="현재 위치"><button>집</button><s>/</s><button class="m" aria-label="숨은 단계 보기">…</button><span class="h"><button>가구</button><s>/</s><button>거실</button><s>/</s><button>의자</button></span><s>/</s><b aria-current="page">흔들의자</b></nav><button class="x tx">다시 줄이기</button></div>`,
  css: `.c{display:grid;gap:10px;justify-items:start;width:min(330px,92%)}nav{display:flex;flex-wrap:wrap;align-items:center;font-size:17px}nav button{min-height:44px;padding:0 6px;color:var(--sub);border-radius:8px}nav button:hover{color:var(--ink);text-decoration:underline;text-underline-offset:4px}s{text-decoration:none;color:var(--sub);opacity:.5}b{padding:0 6px}.m{background:var(--sf);min-height:30px!important;margin:0 6px;padding:0 10px!important}
.h{display:inline-flex;align-items:center;max-width:0;overflow:hidden;opacity:0;visibility:hidden;transition:calc(var(--t)*1.6) cubic-bezier(.3,1,.4,1)}.x{visibility:hidden;min-height:44px;text-decoration:underline;text-underline-offset:4px}.c.o .m{display:none}.c.o .h{max-width:240px;opacity:1;visibility:visible}.c.o .x{visibility:visible}`,
  js: (r, { q }) => { q('.m').onclick = () => q('.c').classList.add('o'); q('.x').onclick = () => q('.c').classList.remove('o'); } },

{ id: 'pages', t: '쪽 번호', e: 'Pagination', k: '페이지네이션', u: '검색 결과나 표처럼 위치를 기억하고 돌아와야 하는 목록에',
  p: ['현재 쪽 양옆으로 하나씩, 그리고 첫 쪽과 끝 쪽을 항상 보여 준다. 나머지는 …으로 줄인다', '칸 수를 일정하게 유지해 번호를 눌러도 버튼 위치가 움직이지 않는다', '현재 쪽 동그라미가 새 번호로 미끄러져 간다', '첫 쪽에서는 이전, 끝 쪽에서는 다음 버튼을 끈다', '쪽을 바꾸면 목록 맨 위로 올라가고 주소에도 쪽 번호를 남긴다'],
  html: `<div class="c"><p>전체 12쪽 중 <b></b>쪽</p><nav aria-label="쪽"></nav></div>`,
  css: `.c{display:grid;gap:18px;justify-items:center}nav{position:relative;display:flex}nav>*{width:36px;height:44px;display:grid;place-items:center;border-radius:min(var(--r),22px);font-variant-numeric:tabular-nums;font-weight:600;position:relative;z-index:1}nav button:hover:not(:disabled){color:var(--ac)}nav button:disabled{opacity:.3;cursor:default}nav i{position:absolute;left:0;top:4px;height:36px;z-index:0;background:var(--ac);transition:transform var(--t) cubic-bezier(.3,1.2,.4,1);border-radius:min(var(--r),18px)}nav [aria-current]{color:var(--ai)!important}`,
  js: (r, { q }) => {
    const N = 12; let p = 4, was = 0;
    const draw = () => {
      const l = p < 5 ? [1, 2, 3, 4, 5, 0, N] : p > N - 4 ? [1, 0, N - 4, N - 3, N - 2, N - 1, N] : [1, 0, p - 1, p, p + 1, 0, N], at = (l.indexOf(p) + 1) * 36;
      q('nav').innerHTML = `<button data-p="${p - 1}" ${p === 1 ? 'disabled' : ''} aria-label="이전 쪽">‹</button>` + l.map(n => n ? `<button data-p="${n}" ${n === p ? 'aria-current="page"' : ''}>${n}</button>` : '<span>…</span>').join('') + `<button data-p="${p + 1}" ${p === N ? 'disabled' : ''} aria-label="다음 쪽">›</button><i style="transform:translateX(${was || at}px)"></i>`;
      void q('nav i').offsetWidth; q('nav i').style.transform = `translateX(${at}px)`; was = at; q('b').textContent = p;
    };
    q('nav').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) { p = +b.dataset.p; draw(); q('[aria-current]').focus({ preventScroll: true }); } }; draw();
  } },

{ id: 'wizard', t: '단계 표시', e: 'Step Wizard', k: '스텝퍼 진행 단계', u: '주문이나 가입처럼 긴 과정을 나눠서 받을 때',
  p: ['위쪽에 단계 이름과 동그라미를 놓고 지나온 단계는 체크로, 현재 단계는 강조색으로 채운다', '다음으로 넘어가면 두 단계를 잇는 선이 왼쪽에서 오른쪽으로 차오른 뒤 다음 동그라미가 켜진다', '지나온 단계는 눌러서 돌아갈 수 있고 적은 내용은 지워지지 않는다', '마지막 단계의 버튼은 “다음” 대신 “주문하기”처럼 실제 일어날 일을 적는다'],
  html: `<div class="c"><ol>${['주소', '배송', '결제'].map(t => `<li><button><i></i>${t}</button></li>`).join('')}</ol><p></p><div class="g2"><button class="btn g">이전</button><button class="btn">다음</button></div></div>`,
  css: `.c{width:min(310px,90%);display:grid;gap:18px;text-align:center}ol{display:flex;justify-content:space-between}li{position:relative;flex:1}li button{display:grid;justify-items:center;gap:4px;width:100%;font-size:14px;font-weight:600;color:var(--sub);position:relative;z-index:1}li i{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--sf);box-shadow:inset 0 0 0 2px var(--line);font-style:normal;transition:var(--t) calc(var(--t)*.8)}
li+li::before,li+li::after{content:"";position:absolute;right:calc(50% + 22px);width:calc(100% - 44px);top:17px;height:3px;background:var(--line);border-radius:2px}li+li::after{background:var(--ac);transform:scaleX(0);transform-origin:0;transition:transform calc(var(--t)*1.4)}li.o i{background:var(--ac);color:var(--ai);box-shadow:none}li.o button{color:var(--ink)}li+li.o::after{transform:none}p{font-weight:600}.g2{display:flex;gap:8px}.g2 .btn{flex:1}.btn:disabled{opacity:.4;cursor:default}`,
  js: (r, { q, qa }) => {
    let s = 1; const l = qa('li'), [b, n] = qa('.g2 .btn'), say = ['어디로 보낼까요?', '언제 받고 싶으세요?', '어떻게 결제할까요?', '주문을 마쳤어요'];
    const set = v => { s = Math.max(0, Math.min(3, v)); l.forEach((x, i) => { x.classList.toggle('o', i <= s); x.querySelector('i').textContent = i < s ? '✓' : i + 1; x.querySelector('button').disabled = i > s; }); q('p').textContent = say[s]; b.disabled = !s; n.textContent = ['다음', '다음', '주문하기', '새 주문'][s]; };
    l.forEach((x, i) => { x.querySelector('button').onclick = () => set(i); }); b.onclick = () => set(s - 1); n.onclick = () => set(s === 3 ? 0 : s + 1); set(1);
  } },

{ id: 'palette', t: '명령 팔레트', e: 'Command Palette', k: 'cmd k 단축키', u: '기능이 많은 도구에서 메뉴를 뒤지지 않고 바로 실행하게 할 때',
  p: ['Ctrl K(맥은 ⌘K)로 화면 가운데 위쪽에 검색창이 열린다', '적는 대로 명령을 거르고 이동, 만들기, 설정처럼 묶음 이름을 붙인다', '위아래 화살표로 고르고 엔터로 실행한다. 마우스를 올리면 선택이 따라온다', '열릴 때 98%에서 100%로 커지며 120ms 안에 끝난다. 자주 쓰는 도구라 느리면 안 된다', '최근에 쓴 명령을 맨 위에 둔다'],
  html: `<button class="btn g b">명령 찾기 <kbd>Ctrl K</kbd></button><div class="v"><div class="pn m"><label>${I.search}<input placeholder="무엇을 할까요?" aria-label="명령 찾기"></label><ul></ul></div></div>`,
  css: `kbd{padding:2px 7px;border-radius:6px;background:var(--st);font:600 13px/1.4 inherit;color:var(--sub)}.v{position:absolute;inset:0;padding:16px;display:grid;place-items:start center;background:#1d121659;opacity:0;visibility:hidden;transition:.12s}.m{width:min(320px,100%);transform:scale(.97);transition:transform .12s;overflow:hidden}label{display:flex;align-items:center;gap:10px;padding:0 14px;border-bottom:1px solid var(--line);color:var(--sub)}input{flex:1;height:50px;outline:0;color:var(--ink)}ul{height:176px;overflow:auto;padding:6px}li{display:flex;justify-content:space-between;padding:9px 12px;border-radius:calc(var(--r)*.6);cursor:pointer}li small{color:var(--sub);font-size:13px}li.o{background:var(--ac);color:var(--ai)}li.o small{color:inherit}&.o .v{opacity:1;visibility:visible}&.o .m{transform:none}`,
  js: (r, { q, qa, esc }) => {
    const all = [['새 문서 만들기', '만들기'], ['일정으로 가기', '이동'], ['글자 크게 보기', '설정'], ['동료 초대하기', '만들기'], ['휴지통으로 가기', '이동'], ['알림 끄기', '설정']], i = q('input'); let at = 0;
    const mark = n => { at = n; qa('li').forEach((l, k) => { l.classList.toggle('o', k === at); if (k === at) q('ul').scrollTop = Math.max(0, l.offsetTop - q('ul').offsetTop - 90); }); };
    const set = v => { r.classList.toggle('o', v); if (v) { i.value = ''; draw(); i.focus({ preventScroll: true }); } else if (r.contains(document.activeElement)) q('.b').focus({ preventScroll: true }); };
    const draw = () => { const v = i.value.trim(); q('ul').replaceChildren(...all.filter(a => a.join('').includes(v)).map(([a, b], n) => { const l = document.createElement('li'), s = document.createElement('small'); s.textContent = b; l.append(a, s); l.onpointermove = () => { if (at !== n) { qa('li').forEach((x, k) => x.classList.toggle('o', k === n)); at = n; } }; l.onclick = () => { q('.b').firstChild.data = a + ' 실행 '; set(false); }; return l; })); mark(0); };
    i.oninput = draw; i.onkeydown = e => { const n = qa('li').length, d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && n) { e.preventDefault(); mark((at + d + n) % n); } if (e.key === 'Enter' && !e.isComposing) qa('li')[at]?.click(); };
    q('.b').onclick = () => set(true); q('.v').onclick = e => { if (e.target === q('.v')) set(false); };
    r.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); set(true); } });
    esc(() => { const was = r.classList.contains('o'); set(false); return was; });
  } },

{ id: 'dock', t: '커지는 독', e: 'Magnifying Dock', k: '맥 dock 확대', u: '아이콘 여러 개를 재미있게 훑게 하고 싶을 때',
  p: ['커서와 가까운 아이콘일수록 크게 부풀고 멀어질수록 원래 크기로 돌아간다. 최대 1.7배, 영향 거리는 110px', '아이콘은 바닥선에 붙은 채 위로 커지고 옆 아이콘은 밀려난다', '누르면 아이콘이 한 번 통 튀어 오른다', '터치 기기에서는 확대를 끄고 이름을 아래에 적는다'],
  html: `<div class="pn k">${[['home', '#e0362c'], ['cal', '#2340e0'], ['edit', '#f0a800'], ['heart', '#d6336c'], ['folder', '#1c8fd6'], ['gear', '#6a585f']].map(([i, c]) => `<button style="--c:${c}" aria-label="${i}">${I[i]}</button>`).join('')}</div>`,
  css: `.k{position:absolute;bottom:44px;display:flex;align-items:flex-end;gap:7px;height:62px;padding:9px;border-radius:calc(var(--r)*1.3)}button{--s:1;width:calc(44px*var(--s));height:calc(44px*var(--s));border-radius:calc(var(--r)*.9*var(--s));background:var(--c);color:#fff;display:grid;place-items:center;transition:width .1s ease-out,height .1s ease-out}svg{width:50%;height:50%}.j{animation:dk .5s}
@keyframes dk{40%{transform:translateY(-26px)}70%{transform:translateY(0)}85%{transform:translateY(-8px)}}`,
  js: (r, { q, qa }) => {
    const b = qa('button'); q('.k').onpointermove = e => { if (e.pointerType === 'touch') return; b.forEach(x => { const c = x.getBoundingClientRect(), d = Math.abs(e.clientX - c.left - c.width / 2); x.style.setProperty('--s', 1 + .7 * Math.max(0, 1 - d / 110) ** 1.4); }); };
    q('.k').onpointerleave = () => b.forEach(x => x.style.setProperty('--s', 1)); b.forEach(x => { x.onclick = () => { x.classList.remove('j'); void x.offsetWidth; x.classList.add('j'); }; });
  } },

{ id: 'scrollspy', t: '따라 켜지는 목차', e: 'Scroll Spy TOC', u: '긴 안내문이나 문서에서 지금 읽는 곳을 알려 줄 때',
  p: ['왼쪽 목차에서 지금 화면 위쪽에 걸린 제목이 강조된다', '목차 옆 세로선의 강조 조각이 그 제목 높이로 미끄러진다', '목차를 누르면 그 제목까지 부드럽게 스크롤하고 주소에도 위치를 남긴다', '맨 끝까지 내리면 짧은 마지막 항목도 반드시 켜지게 한다', '좁은 화면에서는 목차를 위쪽 가로 줄로 바꾼다'],
  html: `<nav><i></i>${['재료', '반죽', '굽기', '보관'].map(t => `<button>${t}</button>`).join('')}</nav><div class="s">${[['재료', '강력분 300g, 물 210g, 소금 6g, 이스트 3g을 준비해요. 물은 손등에 닿았을 때 미지근한 정도가 좋아요.'], ['반죽', '모두 섞어 10분 치댄 뒤 두 배로 부풀 때까지 기다려요. 손가락으로 눌러 자국이 천천히 돌아오면 됐어요.'], ['굽기', '230도로 예열한 오븐에서 25분. 바닥을 두드려 속이 빈 소리가 나면 다 익었어요.'], ['보관', '완전히 식힌 다음 썰어서 얼려 두세요.']].map(([a, b]) => `<h4>${a}</h4><p>${b}</p>`).join('')}</div>`,
  css: `&{grid-template-columns:92px 1fr;place-items:stretch;background:var(--sf)}nav{position:relative;padding:22px 0 0 14px;box-shadow:1px 0 0 var(--line)}nav button{display:block;width:100%;height:40px;padding-left:12px;text-align:left;color:var(--sub);transition:color var(--t)}nav .o{color:var(--ink);font-weight:750}nav i{position:absolute;right:-1px;top:30px;width:3px;height:24px;border-radius:2px;background:var(--ac);transition:transform var(--t) cubic-bezier(.3,1.2,.4,1)}.s{height:264px;overflow:auto;padding:0 20px 24px;position:relative}h4{font-size:21px;padding:22px 0 6px}.s p{font-size:15px;padding-bottom:26px}`,
  js: (r, { q, qa }) => { const s = q('.s'), h = qa('h4'), b = qa('nav button'); s.style.height = r.clientHeight + 'px'; const run = () => { let n = h.findLastIndex(x => x.offsetTop <= s.scrollTop + 50); if (s.scrollTop + s.clientHeight >= s.scrollHeight - 4) n = h.length - 1; n = Math.max(0, n); b.forEach((x, i) => x.classList.toggle('o', i === n)); q('i').style.transform = `translateY(${n * 40}px)`; }; s.onscroll = run; run(); b.forEach((x, i) => { x.onclick = () => s.scrollTo({ top: h[i].offsetTop, behavior: 'smooth' }); }); } },

{ id: 'radial', t: '둥글게 펼쳐지는 메뉴', e: 'Radial Menu', k: '원형 파이 메뉴', u: '그림 도구나 지도에서 손 닿는 자리에 빠른 행동을 둘 때',
  p: ['가운데 버튼을 누르면 행동 다섯 개가 반원을 그리며 퍼져 나온다. 반지름은 92px', '각 버튼은 30ms씩 늦게 출발하고 살짝 지나쳤다가 자리를 잡는다', '고르면 고른 버튼만 커지며 사라지고 나머지는 가운데로 모인다', '화면 가장자리에서 열면 안쪽으로만 펼쳐지게 각도를 바꾼다'],
  html: `<div class="c">${['heart', 'edit', 'copy', 'share', 'trash'].map((i, n) => `<button class="m" style="--a:${-180 + n * 45}deg;--n:${n}" aria-label="${['좋아요', '고치기', '복사', '공유', '지우기'][n]}">${I[i]}</button>`).join('')}<button class="btn p" aria-label="빠른 행동" aria-expanded="false">${I.plus}</button></div>`,
  css: `.c{position:relative;width:64px;height:64px;margin-top:90px}.p{position:absolute;inset:0;width:64px;height:64px;padding:0;border-radius:50%}.p svg{transition:transform var(--t)}.m{position:absolute;left:8px;top:8px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--sf);box-shadow:0 3px 12px #0003;transform:rotate(var(--a)) translateX(0) rotate(calc(var(--a)*-1)) scale(.3);opacity:0;visibility:hidden;transition:var(--t) cubic-bezier(.3,1.5,.5,1) calc(var(--n)*30ms)}.m:hover{background:var(--ac);color:var(--ai)}.c.o .m{opacity:1;visibility:visible;transform:rotate(var(--a)) translateX(96px) rotate(calc(var(--a)*-1))}.c.o .p svg{transform:rotate(45deg)}.c .m.z{opacity:0;transform:rotate(var(--a)) translateX(96px) rotate(calc(var(--a)*-1)) scale(1.7);transition-delay:0s}`,
  js: (r, { q, qa, esc }) => { const c = q('.c'), set = v => { c.classList.toggle('o', v); q('.p').setAttribute('aria-expanded', v); }; q('.p').onclick = () => set(!c.classList.contains('o')); qa('.m').forEach(b => { b.onclick = () => { b.classList.add('z'); set(false); setTimeout(() => b.classList.remove('z'), 500); }; }); esc(() => { const was = c.classList.contains('o'); set(false); return was; }); setTimeout(() => set(true), 600); } },

{ id: 'hidehead', t: '숨었다 나오는 머리줄', e: 'Hide-on-Scroll Header', u: '모바일에서 읽는 공간을 한 줄이라도 더 확보할 때',
  p: ['아래로 내리면 상단 줄이 위로 숨고, 조금이라도 올리면 바로 다시 나온다', '방향이 바뀐 뒤 8px 이상 움직였을 때만 반응해 떨리지 않게 한다', '맨 위에서는 항상 보이고 배경이 투명하며, 내려오면 배경과 얇은 선이 생긴다', '머리줄 안에 포커스가 있으면 숨기지 않는다'],
  html: `<div class="fr"><header><b>동네 소식</b>${I.search}</header><div class="p">${[0, 1, 5, 3, 4].map((n, i) => `<figure><div>${P(n)}</div><p>${['뒷산 산책로가 다시 열렸어요', '토요일 바닷가 청소에 함께해요', '도서관이 밤 열 시까지 문을 열어요', '과일 가게 옆 골목 벽화가 완성됐어요', '꽃시장 새벽 버스가 늘어나요'][i]}</p></figure>`).join('')}</div></div>`,
  css: `header{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;height:54px;padding:0 18px;font-size:18px;transition:transform var(--t),background var(--t),box-shadow var(--t)}header.s{background:var(--sf);box-shadow:0 1px 0 var(--line)}header.h{transform:translateY(-100%)}.p{padding:4px 18px 18px;display:grid;gap:18px}figure div{height:110px;border-radius:var(--r);overflow:hidden}figure p{padding-top:6px;font-weight:600}`,
  js: (r, { q }) => { const f = q('.fr'), h = q('header'); let last = 0; f.onscroll = () => { const y = f.scrollTop; h.classList.toggle('s', y > 4); if (y < 40) { h.classList.remove('h'); last = y; } else if (Math.abs(y - last) > 8) { h.classList.toggle('h', y > last); last = y; } }; } }
]);

/* ================= 카드·목록 ================= */
add('card', [
{ id: 'bento', t: '벤토 그리드', e: 'Bento Grid', u: '제품의 여러 장점을 한 화면에 크기 차이로 보여 줄 때',
  p: ['4열 격자에 크기가 다른 칸을 도시락처럼 채운다. 가장 중요한 칸은 2×2', '칸마다 다른 내용 형식을 쓴다. 그림 하나, 큰 숫자 하나, 짧은 글 하나, 움직이는 조각 하나', '칸 사이 간격은 모두 같고 바깥 모서리가 반듯하게 맞는다', '커서를 올린 칸만 살짝 커지고 안의 그림이 천천히 확대된다', '모바일에서는 2열로 바꾸고 중요한 칸이 맨 위로 온다'],
  html: `<div class="g2"><div class="a">${P(1)}<b>바다까지 걸어서 3분</b></div><div class="b"><strong>4.9</strong>손님 평점</div><div class="c"><i></i><i></i><i></i></div><div class="e"><b>매일 아침 갓 구운 빵</b></div></div>`,
  css: `.g2{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,104px);gap:8px;width:calc(100% - 32px);max-width:460px;font-size:14px}.g2>div{position:relative;border-radius:var(--r);background:var(--sf);overflow:hidden;transition:transform var(--t)}.g2>div:hover{transform:scale(1.02)}.a{grid-area:1/1/3/3}.a .pic{position:absolute;inset:0;transition:transform 1.2s}.a:hover .pic{transform:scale(1.12)}.a b{position:absolute;left:14px;bottom:12px;right:14px;color:#fff;font-size:17px;line-height:1.3}.b{display:grid;place-content:center;justify-items:center}.b strong{font-size:32px;line-height:1.1}.c{display:flex;gap:6px;align-items:flex-end;justify-content:center;padding:22px}.c i{width:12px;height:100%;border-radius:4px;background:var(--ac);transform-origin:bottom;animation:bn 1.4s ease-in-out infinite alternate}.c i:nth-child(2){animation-delay:-.5s}.c i:nth-child(3){animation-delay:-1s}.e{grid-column:3/5;background:var(--ac)!important;color:var(--ai);display:grid;place-items:center;padding:14px;font-size:17px;text-align:center}
@keyframes bn{from{transform:scaleY(.25)}}` },

{ id: 'tilt', t: '기울어지는 카드', e: '3D Tilt Card', u: '티켓, 앨범, 멤버십 카드처럼 손에 쥐고 싶은 물건을 보여 줄 때',
  p: ['커서 위치에 따라 카드가 최대 14도까지 기울어진다', '카드 안의 글자는 앞으로 40px 떠 있어 기울일 때 층이 느껴진다', '빛 반사가 커서를 따라 카드 위를 지나간다', '커서가 떠나면 400ms 동안 부드럽게 평평해진다', '터치 기기에서는 끌 때만 기울이고 스크롤을 막지 않는다'],
  html: `<div class="k"><div class="i">${P(2)}</div><b>밤 산책 음악회</b><small>12월 31일 저녁 8시</small><s></s></div>`,
  css: `&{perspective:800px}.k{position:relative;width:180px;height:220px;padding:18px;border-radius:calc(var(--r)*1.4);color:#fff;display:flex;flex-direction:column;justify-content:flex-end;transform-style:preserve-3d;transform:rotateX(var(--x,0deg)) rotateY(var(--y,0deg));transition:transform .4s;box-shadow:0 18px 40px #0004}.k.m{transition:transform .06s}.i{position:absolute;inset:0;border-radius:inherit;overflow:hidden}b{font-size:20px;line-height:1.25}b,small{transform:translateZ(40px);position:relative}small{font-size:14px}s{position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle at var(--a,50%) var(--b,0%),#ffffff66,transparent 55%);opacity:0;transition:opacity .3s}.k.m s{opacity:1}`,
  js: (r, { q }) => { const k = q('.k'); r.onpointermove = e => { const c = k.getBoundingClientRect(), x = Math.max(-.5, Math.min(.5, (e.clientX - c.left) / c.width - .5)), y = Math.max(-.5, Math.min(.5, (e.clientY - c.top) / c.height - .5)); k.classList.add('m'); for (const [n, v] of [['--x', -y * 28 + 'deg'], ['--y', x * 28 + 'deg'], ['--a', (x + .5) * 100 + '%'], ['--b', (y + .5) * 100 + '%']]) k.style.setProperty(n, v); }; r.onpointerleave = () => { k.classList.remove('m'); k.style.setProperty('--x', '0deg'); k.style.setProperty('--y', '0deg'); }; } },

{ id: 'flip', t: '뒤집는 카드', e: 'Flip Card', u: '단어장, 퀴즈, 명함처럼 앞뒤가 짝을 이루는 내용에',
  p: ['누르면 세로축으로 180도 돌아 뒷면이 나온다. 전환은 기본 시간의 2.4배', '도는 중간에 카드가 살짝 떠올랐다 내려앉아 무게감을 준다', '호버가 아니라 누름으로 뒤집어 터치에서도 되게 한다', '보이지 않는 면은 스크린 리더와 탭 이동에서 빼 준다'],
  html: `<button class="k" aria-label="단어 카드 뒤집기"><span class="f"><b>윤슬</b><small>눌러서 뜻 보기</small></span><span class="f z"><b>윤슬</b>햇빛이나 달빛에 비치어 반짝이는 잔물결</span></button>`,
  css: `&{perspective:1000px}.k{position:relative;width:230px;height:160px;transform-style:preserve-3d;transition:transform calc(var(--t)*2.4) cubic-bezier(.4,.2,.2,1.1);border-radius:var(--r)}.f{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:6px;padding:20px;border-radius:calc(var(--r)*1.3);background:var(--sf);box-shadow:0 10px 26px #00000024;backface-visibility:hidden}.f b{font-size:38px;line-height:1.2}small{color:var(--sub);font-size:14px}.z{transform:rotateY(180deg);background:var(--ac);color:var(--ai)}.z b{font-size:19px}.k.o{transform:rotateY(180deg)}.k.j{animation:fl calc(var(--t)*2.4)}
@keyframes fl{50%{translate:0 -14px}}`,
  js: (r, { q }) => { q('.k').onclick = () => { const k = q('.k'); k.classList.toggle('o'); k.classList.remove('j'); void k.offsetWidth; k.classList.add('j'); }; } },

{ id: 'swipe', t: '넘기는 카드 더미', e: 'Swipe Card Stack', k: '틴더 스와이프', u: '하나씩 보며 좋고 싫음을 빠르게 고르게 할 때',
  p: ['맨 앞 카드를 끌면 손가락을 따라오며 끄는 방향으로 최대 18도 기울어진다', '오른쪽은 “좋아요”, 왼쪽은 “넘기기” 글자가 끈 거리만큼 진해진다', '90px을 넘겨 놓으면 그 방향으로 날아가고, 못 미치면 제자리로 튕겨 돌아온다', '뒤 카드 두 장은 조금씩 작고 아래로 내려가 있다가 앞 카드가 빠지면 앞으로 나온다', '버튼과 좌우 화살표 키로도 넘길 수 있다'],
  html: `<div class="s"></div><div class="g2"><button class="ib pn" aria-label="넘기기">${I.x}</button><button class="ib pn" aria-label="좋아요">${I.heart}</button></div><template>${[0, 1, 2, 3, 4, 5].map(P).join('')}</template>`,
  css: `&{grid-template-rows:1fr auto;padding-bottom:14px}.s{position:relative;width:180px;height:158px;margin-top:-14px}.k{position:absolute;inset:0;border-radius:calc(var(--r)*1.3);overflow:hidden;background:var(--sf);box-shadow:0 6px 18px #00000026;touch-action:pan-y;cursor:grab;transition:transform var(--t) cubic-bezier(.3,1.3,.5,1);user-select:none}.k .i{height:114px;pointer-events:none}.k b{display:block;padding:9px 14px}.k:nth-last-child(2){transform:translateY(17px) scale(.93);filter:brightness(.94)}.k:nth-last-child(n+3){transform:translateY(33px) scale(.86);filter:brightness(.88)}.k.d{transition:none;cursor:grabbing}em{position:absolute;top:12px;padding:3px 10px;border-radius:8px;font-style:normal;font-weight:800;background:#fff;opacity:0}.k .y{left:12px;color:#d32c22}.k .n{right:12px;color:#444}.g2{display:flex;gap:14px}.g2 .ib{border-radius:50%}`,
  js: (r, { q, qa, T }) => {
    const names = ['노을 언덕', '흰 바위 해변', '옥상 야경', '귤밭 오솔길', '벚꽃 둑길', '설악 능선'], src = [...q('template').content.children].map(x => x.outerHTML), s = q('.s'); let n = 0;
    const make = () => { const d = document.createElement('div'), i = n++ % 6; d.className = 'k'; d.innerHTML = `<div class="i">${src[i]}</div><b>${names[i]}</b><em class="y">좋아요</em><em class="n">넘기기</em>`; s.prepend(d); };
    const go = d => { const k = s.lastElementChild; k.style.transition = 'none'; k.animate([{ transform: k.style.transform || 'none', opacity: 1 }, { transform: `translate(${d * 320}px,20px) rotate(${d * 30}deg)`, opacity: 0 }], { duration: T() * 1.4, easing: 'ease-in', fill: 'forwards' }).onfinish = () => { k.remove(); make(); }; };
    make(); make(); make();
    let x0 = null, x = 0;
    s.onpointerdown = e => { const k = s.lastElementChild; if (!k.contains(e.target)) return; x0 = e.clientX; x = 0; s.setPointerCapture(e.pointerId); k.classList.add('d'); };
    s.onpointermove = e => { if (x0 === null) return; x = e.clientX - x0; const k = s.lastElementChild; k.style.transform = `translate(${x}px) rotate(${Math.max(-18, Math.min(18, x / 9))}deg)`; k.querySelector('.y').style.opacity = x / 80; k.querySelector('.n').style.opacity = -x / 80; };
    s.onpointerup = s.onpointercancel = () => { if (x0 === null) return; x0 = null; const k = s.lastElementChild; k.classList.remove('d'); if (Math.abs(x) > 90) go(Math.sign(x)); else { k.style.transform = ''; k.querySelectorAll('em').forEach(v => { v.style.opacity = 0; }); } };
    const [a, b] = qa('.ib'); a.onclick = () => go(-1); b.onclick = () => go(1);
    r.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  } },

{ id: 'accord', t: '아코디언', e: 'Accordion', k: 'faq 접기 펼치기', u: '자주 묻는 질문처럼 제목만 훑고 필요한 것만 열어 볼 때',
  p: ['질문을 누르면 답이 실제 높이만큼 부드럽게 늘어난다. grid-template-rows를 0fr에서 1fr로 바꿔 구현한다', '더하기 아이콘의 세로 줄이 누우며 빼기로 바뀐다', '하나를 열면 먼저 열린 것은 닫힌다', '질문 줄 전체가 버튼이고 aria-expanded로 상태를 알린다', '닫혀 있어도 브라우저의 페이지 내 찾기에 걸리게 한다'],
  html: `<div class="c">${[['예약을 바꿀 수 있나요?', '방문 하루 전까지 예약 화면에서 직접 바꿀 수 있어요.'], ['주차 자리가 있나요?', '건물 뒤편에 네 대까지 무료로 댈 수 있어요.'], ['아이도 함께 가도 되나요?', '일곱 살부터 참여할 수 있고 보호자 한 명은 무료예요.']].map(([a, b], i) => `<div class="k ${i ? '' : 'o'}"><button aria-expanded="${!i}">${a}<i></i></button><div><p>${b}</p></div></div>`).join('')}</div>`,
  css: `.c{width:min(320px,92%)}.k{border-bottom:1px solid var(--line)}.k:first-child{border-top:1px solid var(--line)}.k>button{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:52px;font-weight:650;text-align:left}i{position:relative;width:18px;height:18px;flex:none}i::before,i::after{content:"";position:absolute;left:0;top:8px;width:18px;height:2.5px;border-radius:2px;background:currentColor;transition:transform var(--t)}i::after{transform:rotate(90deg)}.k>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows calc(var(--t)*1.3) cubic-bezier(.3,1,.4,1)}.k p{overflow:hidden;color:var(--sub);font-size:15px;visibility:hidden;transition:visibility 0s var(--t)}.k p::after{content:"";display:block;height:16px}.k.o>div{grid-template-rows:1fr}.k.o p{visibility:visible;transition-delay:0s}.k.o i::after{transform:none}`,
  js: (r, { qa }) => qa('.k').forEach(k => { k.firstChild.onclick = () => { const v = !k.classList.contains('o'); qa('.k').forEach(x => { x.classList.toggle('o', x === k && v); x.firstChild.setAttribute('aria-expanded', x === k && v); }); }; }) },

{ id: 'expand', t: '그 자리에서 커지는 카드', e: 'Shared Element Expand', k: '공유 요소 전환 앱스토어', u: '목록에서 상세로 들어갈 때 어디서 왔는지 잃지 않게',
  p: ['목록의 작은 카드를 누르면 바로 그 카드가 자라나 화면 전체 상세가 된다', '사진, 제목은 새로 나타나지 않고 원래 위치에서 이어져 움직인다', '본문은 카드가 거의 다 커진 뒤에 옅게 나타난다', '닫으면 원래 자리로 정확히 줄어들어 들어간다', 'View Transitions API나 FLIP 기법으로 구현한다'],
  html: `<div class="g2">${[['노을 언덕', 0], ['귤밭 오솔길', 3], ['벚꽃 둑길', 4], ['설악 능선', 5]].map(([t, n]) => `<button class="k"><span>${P(n)}</span><b>${t}</b></button>`).join('')}</div><div class="v" hidden><span></span><button class="ib" aria-label="닫기">${I.x}</button><b></b><p>해 지기 한 시간 전에 도착하면 가장 좋은 빛을 볼 수 있어요. 버스 정류장에서 천천히 걸어 15분.</p></div>`,
  css: `.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:calc(100% - 32px);max-width:360px}.k{height:108px;border-radius:var(--r);overflow:hidden;background:var(--sf);text-align:left;display:flex;flex-direction:column}.k span{flex:1;overflow:hidden}.k b{padding:6px 12px;font-size:15px}.v{position:absolute;inset:0;background:var(--sf);display:flex;flex-direction:column;overflow:hidden}.v[hidden]{display:none}.v span{height:140px;overflow:hidden}.v b{padding:14px 20px 4px;font-size:22px}.v p{padding:0 20px;color:var(--sub);font-size:15px}.v .ib{position:absolute;right:12px;top:12px;border-radius:50%;background:#fff;color:#1d1216}`,
  js: (r, { q, qa, T, esc }) => {
    const v = q('.v'); let from = null, busy = false;
    const frames = () => { const a = from.getBoundingClientRect(), b = r.getBoundingClientRect(); return { clipPath: `inset(${a.top - b.top}px ${b.right - a.right}px ${b.bottom - a.bottom}px ${a.left - b.left}px round 12px)` }; };
    const run = async open => {
      busy = true; const opt = { duration: T() * 1.8, easing: 'cubic-bezier(.3,1,.3,1)', direction: open ? 'normal' : 'reverse' }, a = from.getBoundingClientRect(), b = r.getBoundingClientRect(), ks = a.width / b.width;
      const s = q('.v span'), t = q('.v b');
      s.style.transformOrigin = t.style.transformOrigin = '0 0';
      const jobs = [v.animate([frames(), { clipPath: 'inset(0 0 0 0 round 0px)' }], opt), s.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${ks},${(a.height - 35) / 140})` }, { transform: 'none' }], opt), t.animate([{ transform: `translate(${a.left - b.left - 4}px,${a.bottom - b.top - 176}px) scale(.68)` }, { transform: 'none' }], opt), q('.v p').animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], opt)];
      await Promise.all(jobs.map(j => j.finished)); busy = false;
    };
    qa('.k').forEach(k => { k.onclick = () => { if (busy) return; from = k; q('.v span').innerHTML = k.querySelector('span').innerHTML; q('.v b').textContent = k.querySelector('b').textContent; v.hidden = false; k.style.visibility = 'hidden'; run(true); q('.ib').focus({ preventScroll: true }); }; });
    const shut = async () => { if (busy || v.hidden) return false; await run(false); v.hidden = true; from.style.visibility = ''; from.focus({ preventScroll: true }); };
    q('.ib').onclick = shut; esc(() => !v.hidden && (shut(), true));
  } },

{ id: 'carousel', t: '착 붙는 캐러셀', e: 'Snap Carousel', k: '슬라이드 배너', u: '추천 상품이나 사진 몇 장을 옆으로 넘겨 볼 때',
  p: ['네이티브 가로 스크롤에 scroll-snap을 써서 손을 떼면 카드가 가운데에 착 붙는다', '양옆 카드가 살짝 보여 더 있다는 걸 알린다. 가운데 카드만 100% 크기, 옆은 90%', '아래 점은 현재 위치에서 길쭉하게 늘어난다', '이전·다음 버튼과 화살표 키를 함께 둔다', '저절로 넘어가지 않게 한다. 꼭 필요하면 멈춤 버튼을 둔다'],
  html: `<div class="s" tabindex="0" aria-label="사진 넘겨 보기">${[4, 1, 0, 5, 3].map(n => `<figure>${P(n)}</figure>`).join('')}</div><div class="n"><button class="ib" aria-label="이전">${I.left}</button><p>${'<i></i>'.repeat(5)}</p><button class="ib" aria-label="다음">${I.right}</button></div>`,
  css: `&{align-content:center;gap:10px}.s{display:flex;gap:10px;width:100%;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 18%;scrollbar-width:none}figure{flex:0 0 100%;height:170px;border-radius:calc(var(--r)*1.2);overflow:hidden;scroll-snap-align:center;transform:scale(.9);transition:transform var(--t)}figure.o{transform:none}.n{display:flex;align-items:center;gap:8px}.n p{display:flex;gap:6px}.n i{width:8px;height:8px;border-radius:4px;background:color-mix(in srgb,var(--sub) 45%,transparent);transition:var(--t)}.n i.o{width:24px;background:var(--ac)}`,
  js: (r, { q, qa }) => { const s = q('.s'), f = qa('figure'), d = qa('.n i'), step = () => f[1].offsetLeft - f[0].offsetLeft; let at = 0; const run = () => { at = Math.round(s.scrollLeft / step()); f.forEach((x, i) => x.classList.toggle('o', i === at)); d.forEach((x, i) => x.classList.toggle('o', i === at)); }; const go = k => s.scrollTo({ left: Math.max(0, Math.min(4, at + k)) * step(), behavior: 'smooth' }); s.onscroll = run; run(); const [a, b] = qa('.ib'); a.onclick = () => go(-1); b.onclick = () => go(1); s.onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); go(k); } }; } },

{ id: 'masonry', t: '벽돌 쌓기 갤러리', e: 'Masonry Gallery', k: '핀터레스트', u: '세로 길이가 제각각인 사진을 빈틈없이 모을 때',
  p: ['열 너비는 같고 높이는 사진 비율을 그대로 따른다. 다음 사진은 가장 짧은 열에 놓는다', '사진은 아래에서 12px 올라오며 50ms 간격으로 나타난다', '커서를 올리면 사진 위에 저장 버튼이 떠오르고 다른 사진은 살짝 어두워진다', '사진을 받기 전에 비율만큼 자리를 미리 잡아 화면이 밀리지 않게 한다', '읽는 순서와 탭 이동 순서를 맞춘다'],
  html: `<div class="fr"><div class="g2">${[[0, 120], [1, 84], [4, 96], [3, 130], [5, 90], [2, 118], [4, 80], [0, 104], [1, 126]].map(([n, h], i) => `<figure style="height:${h}px;--i:${i}">${P(n)}<button aria-label="저장">${I.heart}</button></figure>`).join('')}</div></div>`,
  css: `.fr{background:var(--st)}.g2{columns:3;column-gap:8px;padding:12px}figure{position:relative;break-inside:avoid;margin-bottom:8px;border-radius:var(--r);overflow:hidden;animation:ms calc(var(--t)*1.6) calc(var(--i)*50ms) backwards ease-out;transition:filter var(--t)}.g2:has(figure:hover) figure:not(:hover){filter:brightness(.72)}figure button{position:absolute;right:6px;bottom:6px;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:#fff;color:#1d1216;opacity:0;transform:translateY(8px);transition:var(--t)}figure:hover button,figure button:focus-visible,figure .o{opacity:1;transform:none}figure .o{color:#e0362c}figure .o svg{fill:currentColor}
@keyframes ms{from{opacity:0;transform:translateY(16px)}}`,
  js: (r, { qa }) => qa('button').forEach(b => { b.onclick = () => b.classList.toggle('o'); }) },

{ id: 'sortable', t: '끌어서 순서 바꾸기', e: 'Drag to Reorder', k: '드래그 정렬 sortable', u: '할 일, 재생 목록, 메뉴 순서를 직접 정하게 할 때',
  p: ['손잡이를 잡으면 줄이 3% 커지고 그림자가 짙어져 떠오른 느낌을 준다', '끄는 동안 다른 줄이 실시간으로 비켜 주며 빈자리를 만든다', '놓으면 빈자리로 부드럽게 내려앉는다', '손잡이에 포커스를 두고 위아래 화살표를 눌러도 순서가 바뀐다', '바뀐 순서를 스크린 리더에 “2번째로 옮겼어요”처럼 알린다'],
  html: `<ul>${['우유 사기', '화분에 물 주기', '도서관 책 반납', '엄마께 전화'].map(t => `<li><button class="ib" aria-label="${t} 순서 바꾸기">${I.grip}</button>${t}</li>`).join('')}</ul>`,
  css: `ul{position:relative;width:min(290px,90%);height:216px}li{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:4px;height:48px;border-radius:var(--r);background:var(--sf);box-shadow:0 0 0 1px var(--line);font-weight:600;transition:transform var(--t) cubic-bezier(.3,1.2,.4,1),box-shadow var(--t)}li.d{z-index:2;transition:box-shadow var(--t);box-shadow:0 12px 28px #0003,0 0 0 1px var(--line)}.ib{color:var(--sub);cursor:grab;touch-action:none}`,
  js: (r, { qa }) => {
    const l = qa('li'); let o = l.slice(); const H = 56;
    const put = skip => o.forEach((x, i) => { if (x !== skip) x.style.transform = `translateY(${i * H}px)`; });
    l.forEach(x => {
      const b = x.querySelector('button'); let y0 = null, s = 0;
      const move = to => { to = Math.max(0, Math.min(o.length - 1, to)); o = o.filter(v => v !== x); o.splice(to, 0, x); };
      b.onpointerdown = e => { y0 = e.clientY; s = o.indexOf(x) * H; b.setPointerCapture(e.pointerId); x.classList.add('d'); x.style.transform = `translateY(${s}px) scale(1.03)`; };
      b.onpointermove = e => { if (y0 === null) return; const y = Math.max(-14, Math.min(H * 3 + 14, s + e.clientY - y0)); x.style.transform = `translateY(${y}px) scale(1.03)`; move(Math.round(y / H)); put(x); };
      b.onpointerup = b.onpointercancel = () => { y0 = null; x.classList.remove('d'); put(); };
      b.onkeydown = e => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); move(o.indexOf(x) + d); put(); } };
    }); put();
  } },

{ id: 'swiperow', t: '밀어서 지우는 줄', e: 'Swipe Actions', k: '스와이프 삭제 메일', u: '모바일 목록에서 줄마다 버튼을 두지 않고 빠르게 처리할 때',
  p: ['줄을 왼쪽으로 밀면 뒤에서 빨간 지우기 자리가 드러난다', '80px까지 밀고 놓으면 버튼이 보인 채 멈추고, 절반 넘게 밀면 바로 지워진다', '지워질 때 줄이 왼쪽으로 빠져나간 뒤 아래 줄들이 빈자리를 메운다', '바로 되돌릴 수 있는 알림을 함께 띄운다', '밀 수 없는 환경을 위해 각 줄에 더보기 메뉴나 키보드 Delete 키를 둔다'],
  html: `<ul></ul><button class="tx b">목록 되살리기</button>`,
  css: `&{place-items:start center;padding-top:18px}ul{width:min(320px,92%);height:180px}li{position:relative;overflow:hidden;border-radius:var(--r);margin-bottom:8px;background:#d32c22;height:52px}li>button{position:absolute;right:0;top:0;bottom:0;width:80px;color:#fff;font-weight:700}li div{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 16px;background:var(--sf);border-radius:var(--r);font-weight:600;touch-action:pan-y;cursor:grab;transition:transform var(--t) cubic-bezier(.3,1.1,.4,1);user-select:none}li div.d{transition:none}small{color:var(--sub);font-weight:400;font-size:14px}.b{min-height:44px;text-decoration:underline;text-underline-offset:4px}`,
  js: (r, { q, T }) => {
    const fill = () => {
      q('ul').innerHTML = [['택배가 문 앞에 도착했어요', '10:24'], ['내일 모임 장소가 바뀌었어요', '09:10'], ['이번 주 텃밭 소식', '어제']].map(([a, b]) => `<li><button>지우기</button><div tabindex="0">${a}<small>${b}</small></div></li>`).join('');
      r.querySelectorAll('li').forEach(l => {
        const d = l.querySelector('div'); let x0 = null, x = 0, base = 0;
        const out = () => { d.style.transform = 'translateX(-105%)'; l.animate([{ height: '52px', marginBottom: '8px', opacity: 1 }, { height: '52px', marginBottom: '8px', opacity: 1, offset: .4 }, { height: 0, marginBottom: 0, opacity: 0 }], { duration: T() * 2 }).onfinish = () => l.remove(); };
        d.onpointerdown = e => { x0 = e.clientX; d.setPointerCapture(e.pointerId); d.classList.add('d'); };
        d.onpointermove = e => { if (x0 === null) return; x = Math.min(0, base + e.clientX - x0); d.style.transform = `translateX(${x}px)`; };
        d.onpointerup = d.onpointercancel = () => { x0 = null; d.classList.remove('d'); if (x < -l.offsetWidth / 2) return out(); base = x = x < -40 ? -80 : 0; d.style.transform = `translateX(${base}px)`; };
        d.onkeydown = e => { if (e.key === 'Delete') out(); }; l.querySelector('button').onclick = out;
      });
      setTimeout(() => { const d = q('li div'); d?.animate([{ transform: 'none' }, { transform: 'translateX(-56px)' }, { transform: 'none' }], { duration: 900, easing: 'ease-in-out' }); }, 600);
    }; q('.b').onclick = fill; fill();
  } },

{ id: 'tree', t: '폴더 나무', e: 'Tree View', k: '트리 파일 탐색기', u: '폴더, 조직도, 분류처럼 안에 또 들어 있는 구조를 보여 줄 때',
  p: ['폴더를 누르면 화살표가 90도 돌고 안의 항목이 높이를 늘리며 나타난다', '깊이마다 20px씩 들여 쓰고 옅은 세로선으로 같은 층을 이어 준다', '고른 항목은 줄 전체가 옅은 강조색으로 채워진다', '오른쪽 화살표는 펼치기, 왼쪽은 접기, 위아래는 이동. role="tree"와 aria-level을 붙인다'],
  html: `<div class="pn c">${(function f(l) { return `<ul>${l.map(([t, k, o]) => `<li class="${o ? 'o' : ''}"><button>${k ? `<i>${I.right}</i>${I.folder}` : `<i></i>${I.file}`}<span>${t}</span></button>${k ? `<div>${f(k)}</div>` : ''}</li>`).join('')}</ul>`; })([['제주 여행', [['사진', [['첫째 날.jpg'], ['오름.jpg']]], ['일정표.txt']], 1], ['영수증', [['12월.pdf']]]])}</div>`,
  css: `&{place-items:start center;padding-top:16px}.c{width:min(280px,88%);padding:8px}button{display:flex;align-items:center;gap:8px;width:100%;height:38px;padding:0 8px;border-radius:calc(var(--r)*.6);text-align:left}button:hover{background:var(--st)}.s{background:color-mix(in srgb,var(--ac) 16%,transparent)!important;font-weight:650}i{width:16px;height:16px}i svg{width:16px;height:16px;transition:transform var(--t)}button>svg{width:18px;color:var(--sub)}li>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--t)}li>div>ul{overflow:hidden;margin-left:15px;padding-left:6px;box-shadow:inset 1px 0 0 var(--line);visibility:hidden}.o>div{grid-template-rows:1fr}.o>div>ul{visibility:visible}.o>button i svg{transform:rotate(90deg)}`,
  js: (r, { qa }) => { const vis = () => qa('button').filter(b => b.checkVisibility({ visibilityProperty: true })); qa('button').forEach(b => { const l = b.parentNode; b.onclick = () => { qa('.s').forEach(x => x.classList.remove('s')); b.classList.add('s'); if (l.querySelector('div')) l.classList.toggle('o'); }; b.onkeydown = e => { const v = vis(), i = v.indexOf(b); if (e.key === 'ArrowDown') { e.preventDefault(); v[i + 1]?.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); v[i - 1]?.focus(); } if (e.key === 'ArrowRight') l.classList.add('o'); if (e.key === 'ArrowLeft') l.classList.remove('o'); }; }); } },

{ id: 'viewswitch', t: '격자와 목록 바꾸기', e: 'Grid / List Toggle', k: '보기 전환 flip', u: '같은 항목을 그림 위주로도, 정보 위주로도 보고 싶을 때',
  p: ['버튼을 누르면 카드가 사라졌다 나타나지 않고 새 자리로 미끄러져 이동한다(FLIP)', '항목마다 25ms씩 늦게 출발해 물결처럼 바뀐다', '목록 보기에서는 격자에 없던 설명이 옅게 나타난다', '고른 보기 방식을 기억한다'],
  html: `<div class="t"><button class="ib" aria-label="격자로 보기">${I.grid}</button><button class="ib" aria-label="목록으로 보기">${I.list}</button></div><div class="g2">${[['노을', 0], ['바다', 1], ['과수원', 3], ['꽃길', 4]].map(([t, n]) => `<div class="k"><span>${P(n)}</span><b>${t}</b><small>사진 ${12 + n * 7}장</small></div>`).join('')}</div>`,
  css: `&{align-content:start;justify-items:center;padding-top:10px}.t{display:flex;width:min(320px,92%);justify-content:flex-end}.t .o{background:var(--sf);color:var(--ac)}.g2{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:min(320px,92%);margin-top:8px}.k{display:grid;gap:4px;justify-items:center;border-radius:var(--r);background:var(--sf);overflow:hidden;padding-bottom:8px}.k span{width:100%;height:96px;overflow:hidden}.k small{display:none;color:var(--sub);font-size:14px}&.l .g2{grid-template-columns:1fr;gap:6px}&.l .k{grid-template-columns:62px 1fr auto;align-items:center;justify-items:start;padding:0 14px 0 0;gap:12px}&.l .k span{height:42px}&.l small{display:block}`,
  js: (r, { q, qa, T }) => { const [a, b] = qa('.ib'), k = qa('.k'); const set = l => { const was = k.map(x => x.getBoundingClientRect()); r.classList.toggle('l', l); a.classList.toggle('o', !l); b.classList.toggle('o', l); a.setAttribute('aria-pressed', !l); b.setAttribute('aria-pressed', l); k.forEach((x, i) => { const n = x.getBoundingClientRect(); x.animate([{ transform: `translate(${was[i].left - n.left}px,${was[i].top - n.top}px) scale(${was[i].width / n.width},${was[i].height / n.height})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: T() * 1.6, delay: i * 25, easing: 'cubic-bezier(.3,1.1,.4,1)', fill: 'backwards' }); }); }; a.onclick = () => set(false); b.onclick = () => set(true); a.classList.add('o'); } },

{ id: 'timeline', t: '세로 타임라인', e: 'Vertical Timeline', u: '배송 조회, 연혁, 활동 기록처럼 시간 순서가 중요한 내용에',
  p: ['왼쪽 세로선을 따라 점을 찍고 오른쪽에 시간과 내용을 적는다', '지나온 구간의 선은 강조색으로 위에서 아래로 차오르고, 아직 오지 않은 구간은 점선', '현재 위치의 점은 두 겹 고리로 커져 있고 부드럽게 퍼지는 신호를 낸다', '점 안쪽은 끝난 단계만 체크로 채운다', '최신 내용이 무엇인지 글자 굵기로도 구분한다'],
  html: `<ol>${[['12월 21일 14:02', '주문을 받았어요', 'o'], ['12월 22일 09:30', '가게에서 출발했어요', 'o'], ['지금', '우리 동네로 오는 중이에요', 'n'], ['저녁 7시쯤', '문 앞에 도착해요', '']].map(([a, b, c]) => `<li class="${c}"><small>${a}</small>${b}</li>`).join('')}</ol>`,
  css: `ol{display:grid;gap:14px}li{position:relative;padding-left:38px;line-height:1.35;color:var(--sub)}small{display:block;font-size:14px}li::before{content:"";position:absolute;z-index:1;left:3px;top:10px;width:18px;height:18px;border-radius:50%;background:var(--st);box-shadow:inset 0 0 0 2px var(--sub)}li::after{content:"";position:absolute;left:11px;top:28px;bottom:-24px;border-left:2px dashed color-mix(in srgb,var(--sub) 60%,transparent)}li:last-child::after{display:none}.o{color:var(--ink)}.o::before{content:"✓";font:800 12px/18px sans-serif;text-align:center;color:var(--ai);background:var(--ac);box-shadow:none}.o::after{border-left:2px solid var(--ac);transform-origin:top;animation:tl .6s backwards}.o:nth-child(2)::after{animation-delay:.6s}.n{color:var(--ink);font-weight:700}.n small{font-weight:600;color:var(--ac)}.n::before{background:var(--ac);box-shadow:0 0 0 4px var(--st),0 0 0 6px var(--ac);animation:tln 1.8s infinite}
@keyframes tl{from{transform:scaleY(0)}}@keyframes tln{60%,100%{box-shadow:0 0 0 4px var(--st),0 0 0 6px var(--ac),0 0 0 18px transparent}}` },

{ id: 'kanban', t: '칸반 보드', e: 'Kanban Board', k: '드래그 트렐로', u: '일의 진행 상태를 칸으로 나눠 옮기며 관리할 때',
  p: ['카드를 끌어 다른 칸에 놓으면 상태가 바뀐다. 끄는 동안 카드가 3도 기울어진다', '놓을 수 있는 칸은 배경이 옅은 강조색으로 바뀐다', '칸 이름 옆 숫자는 옮기는 즉시 갱신된다', '카드를 두 번 누르거나 엔터를 누르면 다음 칸으로 넘어간다', '모바일에서는 한 칸씩 가로로 넘겨 본다'],
  html: `<div class="g2">${[['할 일', ['포스터 문구', '장소 예약']], ['하는 중', ['초대장 그림']], ['끝', ['예산 짜기']]].map(([t, l]) => `<div class="c"><h4>${t} <span></span></h4>${l.map(x => `<div class="k" tabindex="0">${x}</div>`).join('')}</div>`).join('')}</div>`,
  css: `.g2{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:calc(100% - 24px);height:calc(100% - 28px);max-width:560px}.c{border-radius:var(--r);padding:10px 8px;background:color-mix(in srgb,var(--sub) 11%,var(--st));transition:background var(--t)}.c.o{background:color-mix(in srgb,var(--ac) 20%,var(--st))}h4{font-size:15px;padding:0 4px 8px;display:flex;justify-content:space-between}h4 span{color:var(--sub);font-weight:500}.k{padding:10px;margin-bottom:6px;border-radius:calc(var(--r)*.7);background:var(--sf);box-shadow:0 1px 3px #0002;font-size:14px;font-weight:600;cursor:grab;touch-action:none;user-select:none}.k.d{position:relative;z-index:5;cursor:grabbing;box-shadow:0 12px 24px #0004;pointer-events:none}`,
  js: (r, { qa, T }) => {
    const cs = qa('.c'), count = () => cs.forEach(c => { c.querySelector('span').textContent = c.querySelectorAll('.k').length; });
    const at = (x, y) => cs.find(c => { const b = c.getBoundingClientRect(); return x > b.left && x < b.right && y > b.top && y < b.bottom; });
    const land = (k, c) => { const a = k.getBoundingClientRect(); k.style.transform = ''; if (c) c.append(k); const b = k.getBoundingClientRect(); k.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) rotate(3deg)` }, { transform: 'none' }], { duration: T(), easing: 'ease-out' }); count(); };
    qa('.k').forEach(k => { let s = null; k.onpointerdown = e => { s = [e.clientX, e.clientY]; k.setPointerCapture(e.pointerId); k.classList.add('d'); }; k.onpointermove = e => { if (!s) return; k.style.transform = `translate(${e.clientX - s[0]}px,${e.clientY - s[1]}px) rotate(3deg)`; const o = at(e.clientX, e.clientY); cs.forEach(c => c.classList.toggle('o', c === o)); }; k.onpointerup = k.onpointercancel = e => { if (!s) return; s = null; k.classList.remove('d'); cs.forEach(c => c.classList.remove('o')); const o = at(e.clientX, e.clientY); land(k, o && o !== k.parentNode ? o : null); }; k.ondblclick = () => land(k, cs[(cs.indexOf(k.parentNode) + 1) % 3]); k.onkeydown = e => { if (e.key === 'Enter') { land(k, cs[(cs.indexOf(k.parentNode) + 1) % 3]); k.focus(); } }; }); count();
  } },

{ id: 'pricing', t: '요금제 비교 카드', e: 'Pricing Cards', k: '월간 연간 가격표', u: '구독 요금을 월과 연 단위로 비교하게 할 때',
  p: ['위쪽 스위치로 월과 연을 바꾸면 숫자가 한 자리씩 굴러 새 가격으로 바뀐다', '추천 요금제 하나만 강조색으로 채우고 나머지는 차분하게 둔다', '연 단위에서도 “한 달에 얼마”로 적고 실제 청구 금액을 아래에 작게 밝힌다', '버튼 문구는 “시작하기”보다 “한 달 무료로 써 보기”처럼 구체적으로 적는다'],
  html: `<div class="t"><button aria-pressed="true">매달</button><button aria-pressed="false">매년, 두 달 무료</button></div><div class="g2"><div class="k"><b>혼자</b><strong data-m="4900" data-y="4080"></strong><small></small></div><div class="k p"><b>여럿이</b><strong data-m="9900" data-y="8250"></strong><small></small></div></div>`,
  css: `&{align-content:center;gap:16px}.t{display:flex;padding:4px;border-radius:24px;background:color-mix(in srgb,var(--sub) 18%,var(--st))}.t button{height:40px;padding:0 16px;border-radius:20px;font-weight:600;font-size:15px;transition:background var(--t)}.t [aria-pressed=true]{background:var(--sf);box-shadow:0 1px 3px #0003}.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:min(320px,92%)}.k{display:grid;gap:2px;padding:16px;border-radius:var(--r);background:var(--sf)}.p{background:var(--ac);color:var(--ai)}strong{display:flex;font-size:26px;height:36px;line-height:36px;overflow:hidden;font-variant-numeric:tabular-nums}strong span{display:block}strong i{display:block;font-style:normal;transition:transform calc(var(--t)*2) cubic-bezier(.3,1.1,.4,1)}small{font-size:14px;opacity:.85}`,
  js: (r, { qa }) => {
    const [m, y] = qa('.t button'); qa('strong').forEach(s => { s.innerHTML = '0,000'.replace(/0/g, `<span><i>${[...'0123456789'].map(d => d + '<br>').join('')}</i></span>`) + '원'; });
    const set = k => { m.setAttribute('aria-pressed', k === 'm'); y.setAttribute('aria-pressed', k === 'y'); qa('strong').forEach(s => { const v = s.dataset[k]; s.setAttribute('aria-label', v + '원'); s.querySelectorAll('i').forEach((i, n) => { i.style.transform = `translateY(${-v[n] * 36}px)`; }); s.nextSibling.textContent = k === 'm' ? '한 달, 매달 결제' : `한 달, 매년 ${(s.dataset.m * 10).toLocaleString('ko')}원 결제`; }); };
    m.onclick = () => set('m'); y.onclick = () => set('y'); set('m');
  } }
]);
