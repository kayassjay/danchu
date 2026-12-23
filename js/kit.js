// 견본이 함께 쓰는 재료: 분류 목록, 아이콘, 그림, 공통 CSS, 도우미 함수

const CATS = [
  { id: 'button', s: '버튼', t: '버튼', d: '누르는 순간의 반응으로 다음 행동을 확신하게 만드는 견본', shape: ['c'], c: '#e0362c', h: 4 },
  { id: 'input', s: '입력', t: '입력·폼', d: '적는 부담을 덜고 실수를 바로잡아 주는 입력칸', shape: ['s', 4], c: '#fff4ec', h: 4 },
  { id: 'control', s: '조절', t: '선택·조절', d: '켜고, 고르고, 돌려서 값을 정하는 조작부', shape: ['f', 8, 3.4], c: '#2340e0', h: 2 },
  { id: 'nav', s: '이동', t: '내비게이션', d: '지금 어디에 있고 어디로 갈 수 있는지 알려 주는 길잡이', shape: ['t'], c: '#6b3a26', h: 2 },
  { id: 'card', s: '카드', t: '카드·목록', d: '여러 내용을 훑고, 펼치고, 옮기는 배치', shape: ['s', 2.7], c: '#ffcb3d', h: 4 },
  { id: 'feedback', s: '알림', t: '알림·상태', d: '기다림과 성공, 실패를 알려 주는 신호', shape: ['f', 5, 6], c: '#fff4ec', h: 2 },
  { id: 'overlay', s: '팝업', t: '팝업·오버레이', d: '화면 위에 한 겹 더 얹어 집중시키는 창', shape: ['c'], c: '#2a1a20', h: 4 },
  { id: 'text', s: '글자', t: '글자 모션', d: '읽히면서 움직이는 제목과 숫자', shape: ['h'], c: '#e0362c', h: 2 },
  { id: 'scroll', s: '스크롤', t: '스크롤 모션', d: '내리는 만큼 이야기가 진행되는 연출. 견본 안에서 스크롤해 보세요', shape: ['s', 2.3], c: '#7fc6ff', h: 4 },
  { id: 'motion', s: '전환', t: '전환·물리', d: '상태가 바뀌는 과정을 자연스럽게 잇는 움직임', shape: ['f', 12, 2.6], c: '#ff8338', h: 4 },
  { id: 'cursor', s: '커서', t: '커서·배경', d: '손끝을 따라오거나 뒤에서 분위기를 만드는 효과', shape: ['f', 6, 5], c: '#2340e0', h: 4 },
  { id: 'style', s: '스타일', t: '화면 스타일', d: '같은 카드를 열두 가지 말투로. 디자인 방향을 정할 때 비교해 보세요', shape: ['c'], c: '#ffcb3d', h: 2 },
  { id: 'data', s: '차트', t: '데이터·차트', d: '숫자를 읽히는 모양으로 바꾸는 견본', shape: ['s', 5], c: '#2a1a20', h: 4 },
  { id: 'app', s: '앱', t: '앱 화면 조각', d: '채팅, 재생기, 장바구니처럼 바로 가져다 쓰는 한 덩어리', shape: ['h'], c: '#fff4ec', h: 4 }
];

const ITEMS = [];
const add = (cat, list) => list.forEach(it => ITEMS.push({ cat, ...it }));

const I = Object.fromEntries(Object.entries({
  heart: '<path d="M12 20s-7.5-4.6-9-9.3C1.9 7 4.300 4.500 7.200 4.500c2 0 3.700 1.100 4.800 2.900 1.100-1.800 2.800-2.900 4.800-2.900 2.900 0 5.300 2.500 4.200 6.200C19.500 15.400 12 20 12 20z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>', left: '<path d="m15 6-6 6 6 6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  home: '<path d="m4 11 8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-6 7.500-6s6.500 2 7.500 6"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  play: '<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>', next: '<path d="M6 6v12l9-6zM18 6v12"/>', prev: '<path d="M18 6v12l-9-6zM6 6v12"/>',
  star: '<path d="m12 3.500 2.600 5.500 6 .8-4.400 4.100 1.100 6L12 17l-5.300 2.900 1.100-6L3.400 9.800l6-.8z"/>', cart: '<path d="M3 4h2.500l2 11h10l2-8H6.500"/><circle cx="9" cy="19.500" r="1.200"/><circle cx="16" cy="19.500" r="1.200"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>', file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>', moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3z"/>', more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.500"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', share: '<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', redo: '<path d="M19 12a7 7 0 1 1-2.500-5.400M19 3v4.500h-4.500"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  warn: '<path d="M12 4 2.500 20h19zM12 10v4M12 17h.01"/>', bag: '<path d="M5 8h14l1 12H4zM9 8V7a3 3 0 0 1 6 0v1"/>', back: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>'
}).map(([k, d]) => [k, `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`]));

// 사진 자리에 쓰는 풍경 그림 여섯 장
const P = (n = 0) => {
  const [sky, sun, back, front, x, y, r, a, b] = [
    ['#ffd9c7', '#f2603c', '#d9566a', '#7a1f3a', 84, 34, 14, 'M0 60 34 38l22 16 26-24 38 28v32H0z', 'M0 74q30-16 62-4t58-6v26H0z'],
    ['#cfeaff', '#ffffff', '#3f8fe0', '#1c4fa8', 32, 26, 11, 'M0 52h120v38H0z', 'M0 70q15-7 30 0t30 0 30 0 30 0v20H0z'],
    ['#2b2160', '#ffe08a', '#4a3c96', '#160f38', 92, 22, 9, 'M0 52h14V38h16v18h10V30h18v26h12V42h20v12h12V34h18v56H0z', 'M0 72h22V60h18v14h26V62h20v12h34v16H0z'],
    ['#ffe7a0', '#ff8338', '#e9b93c', '#a8641a', 60, 44, 17, 'M0 58q30-14 60-2t60-6v40H0z', 'M0 76q40-14 70-2t50-6v22H0z'],
    ['#fbd3e2', '#fff4ec', '#ef86ac', '#a12e60', 26, 30, 13, 'M0 56q20-22 44-6t40-10 36 8v42H0z', 'M0 72q26-12 54 0t66-8v26H0z'],
    ['#d9f1ea', '#ffcb3d', '#58a78e', '#1b5a50', 74, 26, 10, 'M0 62 26 30l18 20 24-30 52 44v26H0z', 'M0 78 30 60l22 14 30-16 38 18v14H0z']
  ][n % 6];
  return `<svg class="pic" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${sky}" d="M0 0h120v90H0z"/><circle fill="${sun}" cx="${x}" cy="${y}" r="${r}"/><path fill="${back}" d="${a}"/><path fill="${front}" d="${b}"/></svg>`;
};

// 모든 견본에 깔리는 공통 CSS. '코드' 탭에도 함께 나간다
const KIT = `.demo{position:relative;height:100%;min-height:264px;display:grid;place-items:center;overflow:hidden;background:var(--st);color:var(--ink);font:16px/1.5 "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif;word-break:keep-all}
:where(.demo) :where(*,*::before,*::after){box-sizing:border-box;min-width:0}
:where(.demo) :where(button,input,textarea,select){margin:0;padding:0;border:0;background:none;color:inherit;font:inherit}
:where(.demo) :where(button){cursor:pointer;-webkit-tap-highlight-color:transparent}
:where(.demo) :where(p,h4,ul,ol,figure){margin:0;padding:0}
:where(.demo) :where(ul,ol){list-style:none}
:where(.demo) :where(svg){display:block;flex:none}
:where(.demo) :where(:focus-visible){outline:3px solid var(--ac);outline-offset:2px}
.demo .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:var(--r);background:var(--ac);color:var(--ai);font-weight:650;white-space:nowrap}
.demo .btn.g{background:var(--sf);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.demo .ib{display:grid;place-items:center;width:44px;height:44px;border-radius:var(--r)}
.demo .pn{background:var(--sf);border-radius:var(--r);box-shadow:0 1px 2px #0000001a,0 8px 24px #00000014}
.demo .tx{color:var(--sub);font-size:14px}
.demo .fr{position:absolute;inset:0;overflow:auto;background:var(--sf)}
:where(.demo) :where(*){scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--sub) 45%,transparent) transparent}
.demo .pic{width:100%;height:100%}
@keyframes spin{to{transform:rotate(360deg)}}`;

// 견본 스크립트가 받는 도우미. 화면 밖이거나 '움직임 멈추기'일 때는 반복을 쉰다
function kit(r) {
  const q = s => r.querySelector(s), qa = s => [...r.querySelectorAll(s)];
  const T = () => parseFloat(getComputedStyle(r).getPropertyValue('--t')) || 250;
  let seen = true;
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; }).observe(r);
  const quiet = () => !seen || document.documentElement.classList.contains('still');
  const loop = fn => {
    let last = 0, first = true;
    const tick = t => {
      if (!r.isConnected) return;
      if (first || !quiet()) fn(t, Math.min(40, t - last || 16));
      first = false; last = t;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const every = (ms, fn) => { const id = setInterval(() => { if (!r.isConnected) clearInterval(id); else if (!quiet()) fn(); }, ms); };
  const esc = fn => r.addEventListener('keydown', e => { if (e.key === 'Escape' && fn()) e.preventDefault(); });
  const css = n => { const d = document.createElement('i'); d.style.color = `var(${n})`; r.append(d); const c = getComputedStyle(d).color; d.remove(); return c; };
  return { q, qa, T, loop, every, esc, css };
}
