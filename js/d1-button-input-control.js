/* ================= 버튼 ================= */
add('button', [
{ id: 'press', t: '눌리는 입체 버튼', e: '3D Press Button', u: '가장 중요한 행동 하나를 손맛 있게 강조할 때',
  p: ['버튼 아래쪽에 같은 색을 어둡게 만든 옆면을 6px 두께로 깔아 키캡처럼 보이게 한다', '누르는 동안 5px 내려가고 옆면은 1px만 남는다. 내려갈 때는 60ms로 즉각적이어야 한다', '손을 떼면 cubic-bezier(.3,1.7,.5,1)로 살짝 튀어 오르며 돌아온다', '비활성 상태는 옆면 없이 납작하고 흐리게 보여 준다'],
  html: `<button class="b">주문하기</button>`,
  css: `.b{height:56px;padding:0 34px;border-radius:var(--r);background:var(--ac);color:var(--ai);font-weight:700;font-size:18px;box-shadow:0 6px 0 color-mix(in oklab,var(--ac),#000 38%);transition:transform var(--t) cubic-bezier(.3,1.7,.5,1),box-shadow var(--t) cubic-bezier(.3,1.7,.5,1)}
.b:active{transform:translateY(5px);box-shadow:0 1px 0 color-mix(in oklab,var(--ac),#000 38%);transition-duration:60ms}` },

{ id: 'ripple', t: '물결 버튼', e: 'Ripple Button', k: '리플 머티리얼', u: '누른 위치를 바로 알려 주고 싶은 터치 화면에서',
  p: ['누른 지점의 좌표에서 원이 퍼져 나가 버튼 전체를 덮으며 사라진다', '원은 글자색의 35% 투명도로 시작해 650ms 동안 커지면서 0%가 된다', '빠르게 여러 번 누르면 물결이 겹쳐서 보인다', '물결은 버튼 모서리 밖으로 넘치지 않게 잘라 낸다'],
  html: `<button class="btn b">여기저기 눌러 보세요</button>`,
  css: `.b{position:relative;overflow:hidden;min-height:60px;padding:0 32px;touch-action:manipulation}
i{position:absolute;width:12px;height:12px;border-radius:50%;background:currentColor;opacity:.35;pointer-events:none;transform:translate(-50%,-50%);animation:rip calc(var(--t)*2.6) ease-out forwards}
@keyframes rip{to{transform:translate(-50%,-50%) scale(42);opacity:0}}`,
  js: (r, { q }) => {
    const b = q('.b');
    b.onclick = e => {
      const c = b.getBoundingClientRect(), i = document.createElement('i');
      i.style.left = (e.detail ? e.clientX - c.left : c.width / 2) + 'px';
      i.style.top = (e.detail ? e.clientY - c.top : c.height / 2) + 'px';
      i.onanimationend = () => i.remove();
      b.append(i);
    };
  } },

{ id: 'loadbtn', t: '기다림과 완료 버튼', e: 'Loading to Success Button', u: '결제나 저장처럼 결과가 돌아오기까지 시간이 걸릴 때',
  p: ['누르면 버튼 폭이 줄어 동그라미가 되고 안에서 스피너가 돈다', '완료되면 원래 폭으로 돌아오며 체크 표시와 완료 문구로 바뀐다. 1.6초 뒤 처음 상태가 된다', '처리 중에는 다시 눌러도 요청이 두 번 가지 않게 막고 aria-busy를 켠다', '실패하면 원래 문구로 돌아오고 버튼 아래에 이유를 한 줄로 적는다'],
  html: `<button class="btn b"><span class="a">12,000원 결제</span><i class="s"></i><span class="k">${I.check}결제 완료</span></button>`,
  css: `.b{position:relative;width:176px;height:52px;padding:0;border-radius:max(var(--r),0px);transition:width var(--t) cubic-bezier(.3,1.2,.4,1),border-radius var(--t)}
.b>*{position:absolute;transition:opacity var(--t)}
.k{display:flex;gap:6px;align-items:center}
.s,.k{opacity:0}
.s{width:22px;height:22px;border-radius:50%;border:3px solid;border-right-color:transparent;animation:spin .8s linear infinite}
.b.l{width:52px;border-radius:26px}.b.l .a,.b.o .a{opacity:0}.b.l .s{opacity:1}.b.o .k{opacity:1}`,
  js: (r, { q }) => {
    const b = q('.b');
    b.onclick = () => {
      if (b.matches('.l,.o')) return;
      b.classList.add('l'); b.setAttribute('aria-busy', 'true');
      setTimeout(() => { b.classList.replace('l', 'o'); b.removeAttribute('aria-busy'); setTimeout(() => b.classList.remove('o'), 1600); }, 1500);
    };
  } },

{ id: 'hold', t: '길게 눌러 실행', e: 'Hold to Confirm', k: '롱프레스 삭제', u: '되돌리기 어려운 행동을 확인창 없이 안전하게 받을 때',
  p: ['누르고 있는 동안 왼쪽부터 빨간색이 1.1초에 걸쳐 차오른다', '중간에 손을 떼면 0.2초 만에 빠르게 비워지고 아무 일도 일어나지 않는다', '끝까지 차면 실행되고 문구가 “삭제했어요”로 바뀐다', '스페이스와 엔터를 길게 눌러도 똑같이 동작한다', '채워지는 층의 글자는 흰색, 바탕 층의 글자는 원래 색으로 두 겹을 겹쳐 경계가 또렷하게 갈린다'],
  html: `<button class="btn g b" data-t="길게 눌러 삭제">길게 눌러 삭제</button>`,
  css: `.b{position:relative;width:200px;height:54px;overflow:hidden;user-select:none;touch-action:none}
.b::after{content:attr(data-t);position:absolute;inset:0;display:grid;place-items:center;background:#d32c22;color:#fff;clip-path:inset(0 100% 0 0);transition:clip-path .2s}
.b.h::after{clip-path:inset(0);transition:clip-path 1.1s linear}
.b.o::after{clip-path:inset(0)}`,
  js: (r, { q }) => {
    const b = q('.b'), say = t => { b.textContent = b.dataset.t = t; };
    const on = () => b.classList.contains('o') || b.classList.add('h'), off = () => b.classList.remove('h');
    b.onpointerdown = on; b.onpointerup = b.onpointerleave = b.onblur = off;
    b.oncontextmenu = e => e.preventDefault();
    b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); on(); } };
    b.onkeyup = off;
    b.ontransitionend = () => {
      if (!b.classList.contains('h')) return;
      b.classList.replace('h', 'o'); say('삭제했어요');
      setTimeout(() => { b.classList.remove('o'); say('길게 눌러 삭제'); }, 1500);
    };
  } },

{ id: 'magnet', t: '자석 버튼', e: 'Magnetic Button', u: '포트폴리오나 브랜드 페이지의 단 하나뿐인 버튼에',
  p: ['커서가 버튼 중심에서 120px 안으로 들어오면 버튼이 커서 쪽으로 거리의 40%만큼 끌려온다', '안쪽 글자는 버튼보다 조금 더(추가 15%) 움직여 깊이감을 만든다', '커서가 벗어나면 cubic-bezier(.2,1.7,.4,1)로 출렁이며 제자리로 돌아간다', '터치 기기에서는 효과를 끄고 평범한 버튼으로 둔다'],
  html: `<button class="btn b"><span>가까이 와 보세요</span></button>`,
  css: `.b{height:64px;padding:0 32px;border-radius:32px}.b,span{transition:transform calc(var(--t)*1.4) cubic-bezier(.2,1.7,.4,1)}span{display:block}`,
  js: (r, { q }) => {
    const b = q('.b'), s = q('span');
    r.onpointermove = e => {
      const c = r.getBoundingClientRect(), x = e.clientX - c.left - c.width / 2, y = e.clientY - c.top - c.height / 2;
      const k = Math.hypot(x, y) < 130 && e.pointerType !== 'touch' ? .4 : 0;
      b.style.transform = `translate(${x * k}px,${y * k}px)`; s.style.transform = `translate(${x * k * .35}px,${y * k * .35}px)`;
    };
    r.onpointerleave = () => { b.style.transform = s.style.transform = ''; };
  } },

{ id: 'fill', t: '들어온 쪽에서 차오르는 버튼', e: 'Directional Fill Hover', u: '테두리 버튼의 호버를 조금 더 생기 있게',
  p: ['평소에는 2px 테두리만 있는 투명한 버튼이다', '커서가 들어온 지점에서 강조색 원이 커져 버튼을 채우고, 나간 지점으로 원이 줄어들며 빠진다', '채워지는 동안 글자색은 강조색 위에 읽히는 색으로 함께 바뀐다', '키보드 포커스로 들어오면 가운데에서 차오른다'],
  html: `<button class="b"><span>전시 예매하기</span></button>`,
  css: `.b{position:relative;overflow:hidden;height:56px;padding:0 32px;border-radius:var(--r);font-weight:700;box-shadow:inset 0 0 0 2px var(--ac);transition:color calc(var(--t)*1.4)}
.b::before{content:"";position:absolute;left:var(--x,50%);top:var(--y,50%);width:480px;height:480px;margin:-240px;border-radius:50%;background:var(--ac);transform:scale(0);transition:transform calc(var(--t)*2) cubic-bezier(.2,.7,.2,1)}
.b:hover,.b:focus-visible{color:var(--ai)}.b:hover::before,.b:focus-visible::before{transform:scale(1)}span{position:relative}`,
  js: (r, { q }) => {
    const b = q('.b');
    b.onpointerenter = b.onpointerleave = e => { const c = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - c.left + 'px'); b.style.setProperty('--y', e.clientY - c.top + 'px'); };
  } },

{ id: 'like', t: '좋아요 터짐', e: 'Like Burst', k: '하트 파티클', u: '가벼운 칭찬과 공감을 즐겁게 만들고 싶을 때',
  p: ['누르면 하트가 0.6배로 줄었다가 1.25배까지 커진 뒤 제자리로 돌아오며 색이 채워진다', '동시에 작은 점 12개가 원 모양으로 34px 퍼지며 작아져 사라진다', '숫자는 위로 밀려 올라가며 1 늘어난다. 다시 누르면 조용히 취소되고 점은 터지지 않는다', 'aria-pressed로 눌린 상태를 알린다'],
  html: `<button class="btn g b" aria-pressed="false" aria-label="좋아요"><span class="h">${I.heart}</span><b>128</b></button>`,
  css: `.b{height:56px;padding:0 24px;border-radius:28px;font-size:18px}.h{position:relative}.h svg{width:26px;height:26px;transition:fill var(--t),color var(--t)}
.b.o .h svg{color:#e0362c;fill:#e0362c;animation:lk calc(var(--t)*2) cubic-bezier(.3,1.4,.5,1)}
.h i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#e0362c}.h i:nth-of-type(3n){background:#ffb300}.h i:nth-of-type(3n+1){background:#ff8fb0}
@keyframes lk{20%{transform:scale(.6)}60%{transform:scale(1.25)}}`,
  js: (r, { q, T }) => {
    const b = q('.b'), n = q('b'); let v = 128;
    b.onclick = () => {
      const on = b.classList.toggle('o'); b.setAttribute('aria-pressed', on);
      n.textContent = v += on ? 1 : -1;
      n.animate([{ transform: `translateY(${on ? 12 : -12}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: T(), easing: 'ease-out' });
      if (on) for (let i = 0; i < 12; i++) {
        const d = document.createElement('i'), a = i / 12 * Math.PI * 2; q('.h').append(d);
        d.animate([{ transform: 'none' }, { transform: `translate(${Math.cos(a) * 34}px,${Math.sin(a) * 34}px) scale(0)` }], { duration: T() * 2.6, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' }).onfinish = () => d.remove();
      }
    };
  } },

{ id: 'splitbtn', t: '갈라진 버튼', e: 'Split Button', u: '기본 행동 하나와 비슷한 선택지 몇 개를 함께 둘 때',
  p: ['왼쪽 넓은 부분은 기본 행동을 바로 실행하고 오른쪽 화살표는 메뉴를 연다', '두 부분 사이에 1px 틈을 둬 따로 눌린다는 걸 보여 준다', '메뉴에서 고른 행동이 다음부터 왼쪽 버튼의 기본값이 된다', '메뉴는 버튼 위에서 8px 떠오르며 나타나고 화살표는 180도 돈다', 'Esc와 바깥 클릭으로 닫힌다'],
  html: `<div class="s"><button class="btn a">저장</button><button class="btn c" aria-label="저장 방법 고르기" aria-expanded="false">${I.down}</button><ul class="pn"><li><button>저장</button></li><li><button>저장하고 닫기</button></li><li><button>사본으로 저장</button></li></ul></div>`,
  css: `.s{position:relative;display:flex;gap:1px;margin-top:90px}.a{border-radius:var(--r) 0 0 var(--r);min-width:140px}.c{border-radius:0 var(--r) var(--r) 0;padding:0 12px}
.c svg{transition:transform var(--t)}
ul{position:absolute;right:0;bottom:calc(100% + 8px);width:100%;padding:6px;opacity:0;visibility:hidden;transform:translateY(8px);transition:var(--t)}
li button{width:100%;min-height:42px;padding:0 12px;text-align:left;border-radius:calc(var(--r)*.6)}li button:hover{background:var(--st)}
.s.o ul{opacity:1;visibility:visible;transform:none}.s.o .c svg{transform:rotate(180deg)}`,
  js: (r, { q, qa, esc }) => {
    const s = q('.s'), set = v => { s.classList.toggle('o', v); q('.c').setAttribute('aria-expanded', v); };
    q('.c').onclick = () => set(!s.classList.contains('o'));
    qa('li button').forEach(b => { b.onclick = () => { q('.a').textContent = b.textContent; set(false); q('.a').focus(); }; });
    r.addEventListener('click', e => { if (!s.contains(e.target)) set(false); });
    esc(() => { const was = s.classList.contains('o'); set(false); return was; });
  } },

{ id: 'fab', t: '펼쳐지는 플로팅 버튼', e: 'FAB Speed Dial', u: '어느 화면에서든 새로 만들기를 바로 꺼내 쓰게 할 때',
  p: ['화면 오른쪽 아래에 56px 동그란 버튼을 띄운다', '누르면 더하기 아이콘이 45도 돌아 닫기 모양이 되고, 작은 버튼 3개가 위로 40ms 간격으로 하나씩 튀어나온다', '각 버튼 왼쪽에는 이름표를 함께 보여 준다', '닫을 때는 역순으로 빠르게 접힌다'],
  html: `<div class="f"><div class="m"><button><span class="pn">사진 올리기</span><i>${I.upload}</i></button><button><span class="pn">글 쓰기</span><i>${I.edit}</i></button><button><span class="pn">일정 추가</span><i>${I.cal}</i></button></div><button class="p" aria-label="새로 만들기" aria-expanded="false">${I.plus}</button></div>`,
  css: `.f{position:absolute;right:22px;bottom:20px;display:grid;justify-items:end;gap:10px}
.p{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--ac);color:var(--ai);box-shadow:0 6px 18px #0000003a}.p svg{width:26px;height:26px;transition:transform var(--t) cubic-bezier(.3,1.7,.5,1)}
.m{display:grid;gap:8px;justify-items:end;padding-right:6px}.m button{display:flex;align-items:center;gap:10px;opacity:0;visibility:hidden;transform:translateY(16px) scale(.7);transform-origin:right;transition:var(--t) cubic-bezier(.3,1.5,.5,1)}
.m span{padding:4px 12px;font-size:14px;font-weight:600}.m i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--sf);box-shadow:0 3px 10px #0002}
.f.o .m button{opacity:1;visibility:visible;transform:none}.f.o .m button:nth-child(2){transition-delay:40ms}.f.o .m button:nth-child(1){transition-delay:80ms}.f.o .p svg{transform:rotate(45deg)}`,
  js: (r, { q, esc }) => {
    const f = q('.f'), set = v => { f.classList.toggle('o', v); q('.p').setAttribute('aria-expanded', v); };
    q('.p').onclick = () => set(!f.classList.contains('o')); q('.m').onclick = () => set(false);
    esc(() => { const was = f.classList.contains('o'); set(false); return was; });
    setTimeout(() => set(true), 500);
  } },

{ id: 'copybtn', t: '복사 확인 버튼', e: 'Copy Feedback Button', u: '링크, 코드, 계좌번호를 복사하게 할 때',
  p: ['복사할 값과 버튼을 한 줄에 붙여 둔다', '누르면 겹친 네모 아이콘이 작아지며 사라지고 체크 아이콘이 그 자리에서 커진다', '문구도 “복사”에서 “복사됨”으로 바뀌고 2초 뒤 돌아온다', '버튼 폭은 문구가 바뀌어도 흔들리지 않게 고정한다', '복사가 막히면 값을 선택 상태로 만들어 직접 복사하게 돕는다'],
  html: `<div class="pn c"><code>danchu.example/s/9f2k</code><button class="btn b"><span class="i">${I.copy}${I.check}</span><span class="n" aria-live="polite">복사</span></button></div>`,
  css: `.c{display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;max-width:92%}code{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.b{padding:0 14px}.n{width:3em;text-align:center}.i{display:grid}.i svg{grid-area:1/1;transition:var(--t) cubic-bezier(.3,1.5,.5,1)}.i svg+svg{transform:scale(0)}
.b.o .i svg{transform:scale(0)}.b.o .i svg+svg{transform:none}`,
  js: (r, { q }) => {
    let id;
    q('.b').onclick = () => {
      navigator.clipboard?.writeText(q('code').textContent).catch(() => {});
      q('.b').classList.add('o'); q('.n').textContent = '복사됨'; clearTimeout(id);
      id = setTimeout(() => { q('.b').classList.remove('o'); q('.n').textContent = '복사'; }, 2000);
    };
  } },

{ id: 'slideok', t: '밀어서 실행', e: 'Slide to Confirm', u: '택시 호출이나 송금처럼 실수로 눌리면 안 되는 모바일 행동에',
  p: ['가로로 긴 홈 안에 동그란 손잡이를 두고 오른쪽 끝까지 밀어야 실행된다', '손잡이가 지나간 자리는 강조색으로 채워지고 안내 문구는 점점 옅어진다', '90%를 넘기지 못하고 놓으면 튕기듯 처음으로 돌아간다', '끝까지 밀면 손잡이가 체크로 바뀌고 “호출했어요”를 보여 준다', '키보드에서는 오른쪽 화살표로 밀고 엔터로 바로 실행할 수 있다'],
  html: `<div class="s"><i></i><span>밀어서 택시 부르기</span><button class="k" aria-label="밀어서 택시 부르기">${I.right}</button></div>`,
  css: `.s{--x:0px;--p:0;position:relative;width:min(290px,90%);height:60px;border-radius:30px;background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);display:grid;place-items:center;font-weight:650;overflow:hidden}
i{position:absolute;left:0;top:0;bottom:0;width:calc(var(--x) + 60px);border-radius:30px;background:var(--ac)}span{padding-left:40px;opacity:calc(1 - var(--p)*1.6)}
.k{position:absolute;left:5px;top:5px;width:50px;height:50px;border-radius:50%;background:var(--ai);color:var(--ac);display:grid;place-items:center;transform:translateX(var(--x));touch-action:none;cursor:grab}
.s:not(.d) i{transition:width var(--t) cubic-bezier(.3,1.3,.5,1)}.s:not(.d) .k{transition:transform var(--t) cubic-bezier(.3,1.3,.5,1)}
.s.o span{opacity:1;color:var(--ai);position:relative;padding:0 40px 0 0}`,
  js: (r, { q }) => {
    const s = q('.s'), k = q('.k'); let x = 0, from = null;
    const max = () => s.clientWidth - 60;
    const set = v => { x = Math.max(0, Math.min(max(), v)); s.style.setProperty('--x', x + 'px'); s.style.setProperty('--p', x / max()); };
    const done = () => {
      set(max()); s.classList.add('o'); q('span').textContent = '호출했어요'; k.innerHTML = '✓';
      setTimeout(() => { s.classList.remove('o'); q('span').textContent = '밀어서 택시 부르기'; k.textContent = '›'; set(0); }, 1800);
    };
    k.onpointerdown = e => { if (s.classList.contains('o')) return; from = e.clientX - x; k.setPointerCapture(e.pointerId); s.classList.add('d'); };
    k.onpointermove = e => { if (from !== null) set(e.clientX - from); };
    k.onpointerup = k.onpointercancel = () => { if (from === null) return; from = null; s.classList.remove('d'); x > max() * .9 ? done() : set(0); };
    k.onkeydown = e => { if (e.key === 'ArrowRight') { set(x + 40); if (x >= max()) done(); } if (e.key === 'Enter') { e.preventDefault(); done(); } };
  } },

{ id: 'orbit', t: '테두리를 도는 빛', e: 'Animated Border Beam', u: '어두운 화면에서 한 곳으로 시선을 모을 때. 화면에 하나만',
  p: ['버튼 테두리 2px을 따라 짧은 빛줄기가 2.4초에 한 바퀴 돈다', '빛은 conic-gradient를 회전시키고 안쪽을 배경색으로 덮어 테두리에서만 보이게 한다', '커서를 올리면 도는 속도는 그대로 두고 안쪽 배경만 살짝 밝아진다', '화면에 보이지 않을 때는 애니메이션을 멈춘다'],
  html: `<button class="b"><span>새 버전 써 보기</span></button>`,
  css: `&{background:#1d1216}.b{position:relative;padding:2px;border-radius:var(--r);overflow:hidden;background:#4a353d;color:#fff;font-weight:650}
.b::before{content:"";position:absolute;left:50%;top:50%;width:320px;height:320px;margin:-160px;background:conic-gradient(transparent 0 72%,#ff9db9 92%,#fff);animation:spin 2.4s linear infinite}
span{position:relative;display:grid;place-items:center;height:52px;padding:0 28px;border-radius:max(0px,var(--r) - 2px);background:#2a1a20;transition:background var(--t)}.b:hover span{background:#3a252d}` }
]);

/* ================= 입력·폼 ================= */
add('input', [
{ id: 'float', t: '떠오르는 이름표', e: 'Floating Label Input', u: '공간이 좁은 폼에서 항목 이름을 계속 보여 줘야 할 때',
  p: ['빈 입력칸 안에 항목 이름이 자리표시자처럼 놓여 있다', '포커스하거나 값이 있으면 이름이 위로 11px 올라가고 78% 크기로 줄어든다', '포커스 중에는 테두리와 이름이 강조색으로 바뀐다', '이름은 진짜 label 요소로 입력칸과 연결한다. placeholder로 대신하지 않는다'],
  html: `<div class="g2"><label><input type="text" placeholder=" " autocomplete="off"><span>이름</span></label><label><input type="email" placeholder=" " autocomplete="off"><span>이메일</span></label></div>`,
  css: `.g2{display:grid;gap:12px;width:min(270px,88%)}label{position:relative;display:block}
input{width:100%;height:58px;padding:22px 16px 6px;border-radius:var(--r);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow var(--t);outline:0}
span{position:absolute;left:16px;top:17px;color:var(--sub);pointer-events:none;transform-origin:0 50%;transition:var(--t)}
input:focus{box-shadow:inset 0 0 0 2px var(--ac)}input:focus+span,input:not(:placeholder-shown)+span{transform:translateY(-11px) scale(.78)}input:focus+span{color:var(--ac)}` },

{ id: 'pwmeter', t: '비밀번호 강도', e: 'Password Strength Meter', u: '가입 화면에서 규칙을 외우게 하지 않고 바로 알려 줄 때',
  p: ['입력칸 아래 네 칸짜리 막대가 조건을 채울 때마다 하나씩 차오른다', '조건은 8자 이상, 영문 대소문자, 숫자, 특수문자이고 채운 조건은 체크로 바뀐다', '막대 색은 약함, 보통, 안전에 따라 달라지지만 옆에 글자로도 적는다', '눈 모양 버튼으로 비밀번호를 보거나 숨긴다', '붙여넣기를 막지 않는다'],
  html: `<div class="m"><div class="f"><input type="password" value="Danchu12" autocomplete="new-password" aria-label="비밀번호"><button class="ib" aria-label="비밀번호 보기">${I.eye}</button></div><div class="s"><i></i><i></i><i></i><i></i><b></b></div><ul><li>8자 이상</li><li>대문자와 소문자</li><li>숫자</li><li>특수문자</li></ul></div>`,
  css: `.m{width:min(280px,88%)}.f{display:flex;background:var(--sf);border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line)}.f:focus-within{box-shadow:inset 0 0 0 2px var(--ac)}input{flex:1;height:50px;padding-left:16px;outline:0}.ib{height:50px}
.s{display:flex;gap:5px;align-items:center;margin:12px 0}.s i{flex:1;height:6px;border-radius:3px;background:var(--line);transition:background var(--t)}.s i.o{background:var(--c)}.s b{width:3em;text-align:right;font-size:14px}
ul{display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:14px;color:var(--sub)}li::before{content:"○";margin-right:6px}li.o{color:var(--ink);font-weight:600}li.o::before{content:"✓"}`,
  js: (r, { q, qa }) => {
    const p = q('input');
    p.oninput = () => {
      const v = p.value, ok = [v.length > 7, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /[^\w\s]/.test(v)], n = ok.filter(Boolean).length;
      qa('li').forEach((l, i) => l.classList.toggle('o', ok[i]));
      q('.s').style.setProperty('--c', ['', '#d32c22', '#d32c22', '#e39b00', '#128a5a'][n]);
      qa('.s i').forEach((b, i) => b.classList.toggle('o', i < n));
      q('b').textContent = ['', '약함', '약함', '보통', '안전'][n];
    };
    p.oninput();
    q('.ib').onclick = () => { p.type = p.type === 'text' ? 'password' : 'text'; q('.ib').setAttribute('aria-label', p.type === 'text' ? '비밀번호 숨기기' : '비밀번호 보기'); };
  } },

{ id: 'otp', t: '인증번호 여섯 칸', e: 'OTP Input', k: '코드 입력 pin', u: '문자로 받은 인증번호를 입력받을 때',
  p: ['숫자 한 자리씩 여섯 칸으로 나누고 입력하면 다음 칸으로 자동으로 넘어간다', '빈 칸에서 백스페이스를 누르면 앞 칸으로 돌아가 지운다', '여섯 자리를 한 번에 붙여넣으면 칸마다 나눠 채운다', '다 채우면 자동으로 확인하고, 틀리면 칸 전체가 좌우로 흔들린 뒤 비워진다', 'inputmode="numeric"과 autocomplete="one-time-code"로 숫자 키패드와 자동 입력을 띄운다'],
  html: `<div class="c"><p>예시 번호 <b>123456</b>을 입력해 보세요</p><div class="o">${'<input inputmode="numeric" maxlength="1" autocomplete="one-time-code">'.repeat(6)}</div><p class="m" aria-live="polite">&nbsp;</p></div>`,
  css: `.c{text-align:center;display:grid;gap:14px}.o{display:flex;gap:8px;justify-content:center}input{width:42px;height:54px;text-align:center;font-size:24px;font-weight:700;border-radius:min(var(--r),14px);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);outline:0;transition:var(--t)}
input:focus{box-shadow:inset 0 0 0 2px var(--ac);transform:translateY(-3px)}.k input{box-shadow:inset 0 0 0 2px #128a5a}.o.x{animation:otpx .4s}.m{font-weight:600}
@keyframes otpx{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`,
  js: (r, { q, qa }) => {
    const box = qa('input'), o = q('.o'), m = q('.m');
    const check = () => {
      const v = box.map(b => b.value).join(''); if (v.length < 6) { m.innerHTML = '&nbsp;'; return; }
      if (v === '123456') { o.classList.add('k'); m.textContent = '확인했어요'; }
      else { o.classList.add('x'); m.textContent = '번호가 달라요. 다시 입력해 주세요'; o.onanimationend = () => { o.classList.remove('x'); box.forEach(b => { b.value = ''; }); box[0].focus(); }; }
    };
    box.forEach((b, i) => {
      b.setAttribute('aria-label', i + 1 + '번째 자리');
      b.oninput = () => { b.value = b.value.replace(/\D/g, ''); o.classList.remove('k'); if (b.value) box[i + 1]?.focus(); check(); };
      b.onkeydown = e => { if (e.key === 'Backspace' && !b.value && i) { box[i - 1].value = ''; box[i - 1].focus(); } if (e.key === 'ArrowLeft') box[i - 1]?.focus(); if (e.key === 'ArrowRight') box[i + 1]?.focus(); };
      b.onpaste = e => { e.preventDefault(); const d = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6); [...d].forEach((c, j) => { box[j].value = c; }); box[Math.min(d.length, 5)].focus(); check(); };
    });
  } },

{ id: 'tags', t: '태그 입력', e: 'Tag Input', k: '칩 키워드', u: '관심사, 재료, 받는 사람처럼 여러 개를 자유롭게 적을 때',
  p: ['엔터나 쉼표를 누르면 적은 글이 태그로 바뀌며 톡 튀어나온다', '빈 입력칸에서 백스페이스를 누르면 마지막 태그가 지워진다', '한글 조합 중(isComposing)에는 엔터로 태그가 만들어지지 않게 한다. 마지막 글자가 두 번 들어가는 오류를 막기 위해서다', '같은 태그를 또 적으면 기존 태그가 흔들리며 알려 준다', '태그가 많아지면 줄을 바꿔 상자가 아래로 늘어난다'],
  html: `<div class="b"><span class="g"></span><input placeholder="재료를 적고 엔터" aria-label="재료 추가"></div>`,
  css: `.b{display:flex;flex-wrap:wrap;gap:7px;width:min(310px,90%);padding:10px;border-radius:var(--r);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);cursor:text}.b:focus-within{box-shadow:inset 0 0 0 2px var(--ac)}.g{display:contents}
.g button{display:flex;align-items:center;gap:4px;height:34px;padding:0 8px 0 12px;border-radius:min(var(--r),17px);background:color-mix(in srgb,var(--ac) 16%,var(--sf));font-weight:600;font-size:15px;animation:tg var(--t) cubic-bezier(.3,1.7,.5,1)}.g svg{width:15px}
.g .x{animation:tgx .3s}input{flex:1 1 130px;height:34px;padding:0 6px;outline:0}
@keyframes tg{from{transform:scale(.6);opacity:0}}@keyframes tgx{25%,75%{transform:translateX(-5px)}50%{transform:translateX(5px)}}`,
  js: (r, { q, qa }) => {
    const i = q('input'), x = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
    const put = t => {
      t = t.trim(); if (!t) return;
      const old = qa('.g button').find(b => b.dataset.t === t);
      if (old) { old.className = ''; void old.offsetWidth; old.className = 'x'; return; }
      const b = document.createElement('button'); b.dataset.t = t; b.textContent = t; b.insertAdjacentHTML('beforeend', x); b.setAttribute('aria-label', t + ' 빼기'); b.onclick = () => { b.remove(); i.focus(); };
      q('.g').append(b);
    };
    ['두부', '애호박', '된장'].forEach(put);
    i.onkeydown = e => {
      if (e.isComposing) return;
      if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); put(i.value); i.value = ''; }
      if (e.key === 'Backspace' && !i.value) qa('.g button').at(-1)?.remove();
    };
    q('.b').onclick = e => { if (e.target === q('.b')) i.focus(); };
  } },

{ id: 'combo', t: '초성으로 찾는 자동완성', e: 'Autocomplete Combobox', k: '콤보박스 검색 추천', u: '선택지가 열 개를 넘어 드롭다운이 길어질 때',
  p: ['입력할 때마다 목록을 거르고, 맞는 글자를 굵게 표시한다', '초성만 적어도 찾는다. “ㅈㅈ”을 적으면 전주와 진주가 나온다', '위아래 화살표로 움직이고 엔터로 고르며 Esc로 닫는다', '결과가 없으면 빈 상자 대신 “찾는 곳이 없어요”를 보여 준다', 'role="combobox"와 aria-activedescendant로 현재 후보를 알린다'],
  html: `<div class="c"><input role="combobox" aria-expanded="true" aria-label="도시 찾기" placeholder="도시 이름이나 초성 (ㅈㅈ)"><ul class="pn" role="listbox"></ul></div>`,
  css: `&{place-items:start center;padding-top:22px}.c{width:min(280px,88%)}input{width:100%;height:50px;padding:0 16px;border-radius:var(--r);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);outline:0}input:focus{box-shadow:inset 0 0 0 2px var(--ac)}
ul{margin-top:8px;padding:6px;height:164px;overflow:auto}li{padding:8px 12px;border-radius:calc(var(--r)*.6);cursor:pointer}li.o{background:var(--ac);color:var(--ai)}li.n{color:var(--sub);cursor:default}b{font-weight:800;text-decoration:underline;text-underline-offset:3px}`,
  js: (r, { q, qa }) => {
    const all = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '수원', '춘천', '강릉', '청주', '전주', '진주', '제주', '여수', '경주', '속초', '통영'];
    const CHO = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], cho = s => [...s].map(c => { const n = c.charCodeAt(0) - 44032; return n >= 0 && n < 11172 ? CHO[Math.floor(n / 588)] : c; }).join('');
    const i = q('input'), u = q('ul'); let at = 0;
    const mark = () => qa('li').forEach((l, n) => { l.classList.toggle('o', n === at && !l.matches('.n')); if (n === at) l.scrollIntoView({ block: 'nearest', container: 'nearest' }); });
    const draw = () => {
      const v = i.value.trim(), hit = all.map(c => [c, v ? (c.includes(v) ? c.indexOf(v) : cho(c).indexOf(v)) : 0]).filter(h => h[1] >= 0);
      at = 0; u.replaceChildren(...(hit.length ? hit : [['찾는 곳이 없어요', -1]]).map(([c, p]) => {
        const l = document.createElement('li');
        if (p < 0) { l.className = 'n'; l.textContent = c; return l; }
        l.setAttribute('role', 'option'); const b = document.createElement('b'); b.textContent = c.slice(p, p + v.length);
        l.append(c.slice(0, p), b, c.slice(p + v.length)); l.onclick = () => { i.value = c; draw(); }; return l;
      }));
      u.querySelector('li').classList.toggle('o', hit.length > 0);
    };
    i.oninput = draw;
    i.onkeydown = e => { const n = qa('li').length, d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); at = (at + d + n) % n; mark(); } if (e.key === 'Enter' && !e.isComposing) qa('li')[at]?.click(); };
    draw();
  } },

{ id: 'valid', t: '바로 알려 주는 검증', e: 'Inline Validation', k: '유효성 폼 오류', u: '제출하고 나서야 오류를 알게 되는 폼을 고칠 때',
  p: ['입력하는 중에는 꾸짖지 않고, 칸을 떠날 때(blur) 처음 검사한다', '한 번 오류가 난 칸은 그때부터 입력할 때마다 다시 검사해 고치는 순간 바로 풀어 준다', '오류는 칸 바로 아래에 “@ 뒤에 주소를 적어 주세요”처럼 고치는 방법으로 적는다', '통과하면 오른쪽에 체크가 나타난다', 'aria-invalid와 aria-describedby로 오류 문구를 연결한다'],
  html: `<label class="f">이메일<span><input type="text" inputmode="email" value="danchu@" autocomplete="off">${I.check}</span><em aria-live="polite"></em></label>`,
  css: `.f{width:min(280px,88%);display:grid;gap:8px;font-weight:650}span{position:relative;display:block}input{width:100%;height:52px;padding:0 44px 0 16px;border-radius:var(--r);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);outline:0;font-weight:400;transition:box-shadow var(--t)}input:focus{box-shadow:inset 0 0 0 2px var(--ac)}
svg{position:absolute;right:14px;top:16px;color:#128a5a;transform:scale(0);transition:transform var(--t) cubic-bezier(.3,1.7,.5,1)}em{font-style:normal;font-weight:500;font-size:14px;min-height:21px;color:light-dark(#c4241b,#ff8f85);opacity:0;transform:translateY(-6px);transition:var(--t)}
.f.x input{box-shadow:inset 0 0 0 2px #d32c22}.f.x em{opacity:1;transform:none}.f.k svg{transform:none}`,
  js: (r, { q }) => {
    const f = q('.f'), i = q('input'); let dirty = false;
    const why = v => !v ? '이메일을 적어 주세요' : !v.includes('@') ? '@를 넣어 주세요. 예: hana@example.com' : !/@.+/.test(v) ? '@ 뒤에 주소를 적어 주세요' : !/@[^@\s]+\.[a-z]{2,}$/i.test(v) ? '.com이나 .kr까지 적어 주세요' : '';
    const run = () => { const m = why(i.value.trim()); f.classList.toggle('x', !!m); f.classList.toggle('k', !m); if (m) q('em').textContent = m; i.setAttribute('aria-invalid', !!m); };
    i.onblur = () => { dirty = true; run(); }; i.oninput = () => { if (dirty) run(); else f.classList.toggle('k', !why(i.value.trim())); };
    dirty = true; run();
  } },

{ id: 'grow', t: '늘어나는 글상자', e: 'Auto-growing Textarea', k: '글자 수 카운터', u: '댓글, 후기처럼 길이를 예상하기 어려운 글을 받을 때',
  p: ['한 줄로 시작해 글이 길어지면 상자가 따라 늘어나고, 다섯 줄부터는 안에서 스크롤된다', '오른쪽 아래 동그란 고리가 남은 글자 수만큼 채워진다', '20자 남으면 남은 숫자를 보여 주고, 넘치면 빨간색으로 바뀌며 등록 버튼을 끈다', '넘친 글자를 잘라 버리지 않고 그대로 둔다. 사용자가 직접 줄이게 한다'],
  html: `<div class="pn b"><textarea rows="1" aria-label="후기">빵이 갓 나온 시간에 맞춰 갔더니</textarea><div class="f"><svg viewBox="0 0 36 36" width="30" height="30"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15" pathLength="100"/></svg><b></b><button class="btn">등록</button></div></div>`,
  css: `.b{width:min(300px,90%);padding:12px}textarea{width:100%;resize:none;outline:0;padding:4px;max-height:128px;display:block}.f{display:flex;align-items:center;gap:10px;margin-top:8px}.f svg{transform:rotate(-90deg)}circle{fill:none;stroke:var(--line);stroke-width:4}.v{stroke:var(--ac);stroke-dasharray:var(--p) 100;transition:stroke-dasharray var(--t)}
b{flex:1;font-size:14px}.x .v{stroke:#d32c22}.x b{color:light-dark(#c4241b,#ff8f85)}.btn:disabled{opacity:.4;cursor:not-allowed}`,
  js: (r, { q }) => {
    const t = q('textarea'), MAX = 60;
    const run = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; const left = MAX - [...t.value].length; q('.b').classList.toggle('x', left < 0); r.style.setProperty('--p', Math.min(100, (1 - left / MAX) * 100)); q('b').textContent = left <= 20 ? left < 0 ? `${-left}자 넘쳤어요` : `${left}자 남음` : ''; q('.btn').disabled = left < 0 || !t.value.trim(); };
    t.oninput = run; run();
    q('.btn').onclick = () => { t.value = ''; run(); t.focus(); };
  } },

{ id: 'drop', t: '끌어다 놓는 업로드', e: 'Drag and Drop Upload', k: '파일 첨부 드롭존', u: '파일을 한 번에 여러 개 받을 때',
  p: ['점선 상자 위로 파일을 끌고 오면 상자가 살짝 커지고 점선이 강조색으로 흐른다', '눌러서 고르는 방법도 함께 둔다. 끌어 놓기만 있으면 모바일에서 쓸 수 없다', '올린 파일은 이름, 크기, 진행 막대가 있는 줄로 바뀐다', '너무 큰 파일은 올리기 전에 이유와 제한 크기를 알려 준다'],
  html: `<div class="c"><label class="z"><input type="file" multiple>${I.upload}<b>파일을 끌어 놓거나 눌러서 고르기</b><span class="tx">실제로 전송되지는 않아요</span></label><ul></ul></div>`,
  css: `.c{width:min(300px,90%);display:grid;gap:10px}.z{position:relative;display:grid;justify-items:center;gap:4px;padding:26px 12px;text-align:center;border-radius:var(--r);border:2px dashed color-mix(in srgb,var(--sub) 50%,transparent);cursor:pointer;transition:var(--t)}.z b{font-size:15px}.z svg{width:28px;height:28px;margin-bottom:4px;transition:transform var(--t) cubic-bezier(.3,1.7,.5,1)}
input{position:absolute;inset:0;opacity:0;cursor:pointer}.z:hover,.z:focus-within,.z.o{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 8%,transparent)}.z.o{transform:scale(1.03)}.z.o svg{transform:translateY(-6px)}
li{position:relative;display:flex;gap:10px;align-items:center;height:42px;padding:0 12px;border-radius:calc(var(--r)*.7);background:var(--sf);overflow:hidden;font-size:14px}li span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}li i{position:absolute;left:0;bottom:0;height:3px;background:var(--ac);width:100%;animation:upl 1.4s ease-out}
@keyframes upl{from{width:0}}`,
  js: (r, { q }) => {
    const z = q('.z');
    const put = f => { const l = document.createElement('li'), s = document.createElement('span'), i = document.createElement('i'); s.textContent = f.name; l.append(s, f.size > 1e6 ? (f.size / 1e6).toFixed(1) + 'MB' : Math.ceil(f.size / 1e3) + 'KB', i); i.onanimationend = () => i.remove(); q('ul').prepend(l); while (q('ul').children.length > 2) q('ul').lastChild.remove(); };
    z.ondragover = e => { e.preventDefault(); z.classList.add('o'); }; z.ondragleave = () => z.classList.remove('o');
    z.ondrop = e => { e.preventDefault(); z.classList.remove('o'); [...e.dataTransfer.files].forEach(put); };
    q('input').onchange = e => { [...e.target.files].forEach(put); e.target.value = ''; };
    put({ name: '봄 소풍 사진.jpg', size: 2400000 });
  } },

{ id: 'phone', t: '저절로 끊어지는 전화번호', e: 'Input Mask', k: '하이픈 자동 포맷', u: '전화번호, 카드번호, 사업자번호처럼 끊어 읽는 숫자를 받을 때',
  p: ['숫자만 입력하면 010-1234-5678 모양으로 하이픈이 저절로 들어간다', '아직 적지 않은 자리는 옅은 글씨로 형식을 미리 보여 준다', '가운데를 고쳐도 커서가 맨 끝으로 튀지 않고 제자리를 지킨다', '하이픈이 섞인 번호를 붙여넣어도 알아서 정리한다', '저장할 때는 숫자만 남긴다'],
  html: `<label class="f">휴대폰 번호<span><i aria-hidden="true"></i><input inputmode="numeric" value="010-23" autocomplete="off"></span></label>`,
  css: `.f{display:grid;gap:8px;font-weight:650;width:min(280px,88%)}span{position:relative;display:block;background:var(--sf);border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line)}span:focus-within{box-shadow:inset 0 0 0 2px var(--ac)}input,i{display:block;width:100%;height:60px;padding:0 18px;font:600 23px/60px ui-monospace,Consolas,monospace;letter-spacing:.02em;outline:0;position:relative}i{position:absolute;inset:0;color:var(--sub);opacity:.5;white-space:pre}`,
  js: (r, { q }) => {
    const i = q('input'), g = q('i'), form = '010-0000-0000';
    const run = () => {
      const before = i.value.slice(0, i.selectionStart).replace(/\D/g, '').length;
      const d = i.value.replace(/\D/g, '').slice(0, 11);
      i.value = [d.slice(0, 3), d.slice(3, 7), d.slice(7)].filter(Boolean).join('-');
      let c = 0, n = 0; while (n < before && c < i.value.length) if (/\d/.test(i.value[c++])) n++;
      if (r.contains(document.activeElement)) i.setSelectionRange(c, c);
      g.textContent = ' '.repeat(i.value.length) + form.slice(i.value.length);
    };
    i.oninput = run; run();
  } },

{ id: 'cal', t: '달력으로 날짜 고르기', e: 'Date Range Picker', k: '캘린더 기간 선택', u: '숙소 예약이나 휴가 신청처럼 시작과 끝을 고를 때',
  p: ['첫 번째 누름은 시작일, 두 번째 누름은 종료일이 된다. 더 앞 날짜를 누르면 시작일을 다시 잡는다', '종료일을 고르기 전에는 커서가 올라간 날까지 띠로 미리 보여 준다', '시작과 끝은 강조색 동그라미, 사이는 옅은 띠로 이어진다', '오늘은 굵은 점으로 표시하고 지난 날짜는 고를 수 없게 한다', '달을 넘길 때는 넘기는 방향으로 밀려 들어온다'],
  html: `<div class="pn c"><header><button class="ib" aria-label="이전 달">${I.left}</button><b aria-live="polite"></b><button class="ib" aria-label="다음 달">${I.right}</button></header><div class="g"></div></div>`,
  css: `.c{width:280px;padding:4px 12px 8px}header{display:flex;align-items:center;justify-content:space-between}.ib{height:38px}.g{display:grid;grid-template-columns:repeat(7,1fr);row-gap:1px;text-align:center;font-size:14px}.g span{color:var(--sub);font-size:13px}
.g button{position:relative;height:29px;font-variant-numeric:tabular-nums;z-index:0}.g button:disabled{opacity:.32;cursor:default}.g .r{background:color-mix(in srgb,var(--ac) 18%,transparent)}.g .s,.g .e{color:var(--ai);font-weight:700}.g .s::before,.g .e::before{content:"";position:absolute;inset:0;left:calc(50% - 14.5px);width:29px;border-radius:50%;background:var(--ac);z-index:-1}
.g .s.r{background:linear-gradient(90deg,transparent 50%,color-mix(in srgb,var(--ac) 18%,transparent) 50%)}.g .e.r{background:linear-gradient(270deg,transparent 50%,color-mix(in srgb,var(--ac) 18%,transparent) 50%)}.g .n::after{content:"";position:absolute;left:calc(50% - 2px);bottom:1px;width:4px;height:4px;border-radius:50%;background:currentColor}`,
  js: (r, { q, qa, T }) => {
    const now = new Date(); now.setHours(0, 0, 0, 0); let y = now.getFullYear(), m = now.getMonth(), a = null, z = null;
    const paint = hov => { const end = z ?? (a && hov > a ? hov : null); qa('.g button').forEach(b => { const d = +b.dataset.d; b.className = [d === a && 's', d === end && 'e', a && end && d >= a && d <= end && 'r', d === +now && 'n'].filter(Boolean).join(' '); }); };
    const draw = dir => {
      q('header b').textContent = `${y}년 ${m + 1}월`; const g = q('.g');
      g.innerHTML = [...'일월화수목금토'].map(d => `<span>${d}</span>`).join('') + '<i></i>'.repeat(new Date(y, m, 1).getDay()) + Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => { const d = +new Date(y, m, i + 1); return `<button data-d="${d}" ${d < +now ? 'disabled' : ''} aria-label="${m + 1}월 ${i + 1}일">${i + 1}</button>`; }).join('');
      if (dir) g.animate([{ transform: `translateX(${dir * 24}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: T(), easing: 'ease-out' });
      paint();
    };
    const [p, n] = qa('.ib'), go = d => { const x = new Date(y, m + d, 1); y = x.getFullYear(); m = x.getMonth(); draw(d); };
    p.onclick = () => go(-1); n.onclick = () => go(1);
    q('.g').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = +b.dataset.d; if (!a || z || d <= a) { a = d; z = null; } else z = d; paint(); };
    q('.g').onpointerover = e => { const b = e.target.closest('button'); if (b && a && !z) paint(+b.dataset.d); };
    a = +new Date(y, m, now.getDate() + 1); z = +new Date(y, m, now.getDate() + 4); draw();
  } },

{ id: 'inline', t: '제자리에서 고치기', e: 'Inline Edit', u: '제목이나 이름 하나를 고치려고 설정 화면까지 가지 않게 할 때',
  p: ['글자에 커서를 올리면 옅은 배경과 연필이 나타나 고칠 수 있다고 알려 준다', '누르면 글자 크기와 위치가 그대로인 입력칸으로 바뀌고 전체가 선택된다', '엔터나 바깥 클릭은 저장, Esc는 원래대로 되돌리기', '저장되면 옆에 “저장됨”이 잠깐 나타났다 사라진다', '빈 값으로는 저장하지 않는다'],
  html: `<div class="c"><p class="tx">눌러서 이름을 바꿔 보세요</p><button class="v"><span>주말 텃밭 모임</span>${I.edit}</button><input aria-label="모임 이름" hidden><p class="s tx" aria-live="polite">&nbsp;</p></div>`,
  css: `.c{display:grid;gap:4px;width:min(290px,90%)}.v,input{width:100%;height:56px;padding:0 12px;border-radius:var(--r);font-size:25px;font-weight:750;text-align:left}.v{display:flex;align-items:center;gap:10px}.v svg{opacity:0;transition:opacity var(--t)}.v:hover,.v:focus-visible{background:var(--sf)}.v:hover svg,.v:focus-visible svg{opacity:.6}input{background:var(--sf);outline:2px solid var(--ac)}.c>p{padding-left:12px}[hidden]{display:none}`,
  js: (r, { q }) => {
    const v = q('.v'), i = q('input'), t = q('.v span');
    v.onclick = () => { i.value = t.textContent; v.hidden = true; i.hidden = false; i.focus({ preventScroll: true }); i.select(); };
    const end = save => { if (i.hidden) return; const n = i.value.trim(); i.hidden = true; v.hidden = false; if (save && n && n !== t.textContent) { t.textContent = n; q('.s').textContent = '저장됨'; setTimeout(() => { q('.s').innerHTML = '&nbsp;'; }, 1500); } };
    i.onblur = () => end(true);
    i.onkeydown = e => { if (e.isComposing) return; if (e.key === 'Enter') { end(true); v.focus(); } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(false); v.focus(); } };
  } },

{ id: 'qty', t: '굴러가는 수량 조절', e: 'Number Stepper', k: '카운터 플러스 마이너스', u: '장바구니 수량이나 인원수처럼 조금씩 바꾸는 숫자에',
  p: ['더하기를 누르면 숫자가 아래에서 위로, 빼기를 누르면 위에서 아래로 굴러 바뀐다', '최솟값에서는 빼기 버튼을 끄고 더 누르면 숫자가 살짝 흔들린다', '버튼을 길게 누르면 점점 빠르게 바뀐다', '합계 금액도 같은 박자로 함께 바뀐다'],
  html: `<div class="c"><div class="pn s"><button class="ib" aria-label="하나 빼기">${I.minus}</button><output><b>2</b></output><button class="ib" aria-label="하나 더하기">${I.plus}</button></div><p>소금빵 <strong>6,400원</strong></p></div>`,
  css: `.c{display:grid;justify-items:center;gap:14px}.s{display:flex;align-items:center;padding:6px}.s output{position:relative;width:64px;height:44px;overflow:hidden}.s b{position:absolute;inset:0;display:grid;place-items:center;font-size:25px;font-variant-numeric:tabular-nums}.ib:hover{background:var(--st)}.ib:active{transform:scale(.88)}.ib:disabled{opacity:.3;cursor:not-allowed}strong{font-variant-numeric:tabular-nums}`,
  js: (r, { q, qa, T }) => {
    const [m, p] = qa('.ib'), o = q('output'); let n = 2, id;
    const go = d => {
      const v = Math.max(1, Math.min(20, n + d)); if (v === n) return; n = v;
      const old = o.lastElementChild, b = document.createElement('b'); b.textContent = n; o.append(b);
      const opt = { duration: T(), easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'forwards' };
      b.animate([{ transform: `translateY(${d * 100}%)` }, { transform: 'none' }], opt); old.animate([{ transform: 'none' }, { transform: `translateY(${-d * 100}%)` }], opt).onfinish = () => old.remove();
      m.disabled = n === 1; p.disabled = n === 20; q('strong').textContent = (n * 3200).toLocaleString('ko') + '원';
    };
    [[m, -1], [p, 1]].forEach(([b, d]) => {
      b.onclick = () => go(d);
      b.onpointerdown = () => { let w = 260; const rep = () => { go(d); w = Math.max(60, w * .85); id = setTimeout(rep, w); }; id = setTimeout(rep, 450); };
      b.onpointerup = b.onpointerleave = () => clearTimeout(id);
    });
  } },

{ id: 'findbox', t: '펼쳐지는 검색창', e: 'Expanding Search', u: '상단 메뉴 공간이 좁아 평소에는 아이콘만 두고 싶을 때',
  p: ['돋보기 버튼을 누르면 그 자리에서 왼쪽으로 입력칸이 늘어나고 바로 커서가 들어간다', '늘어나는 동안 옆의 메뉴는 옅어지며 자리를 비켜 준다', '글자를 적으면 지우기 버튼이 나타난다', '빈 상태에서 바깥을 누르거나 Esc를 누르면 다시 아이콘으로 접힌다'],
  html: `<div class="pn n"><b>책방</b><nav><span>신간</span><span>잡지</span></nav><form class="s"><input placeholder="책 제목, 지은이" aria-label="검색"><button class="ib" aria-label="검색 열기">${I.search}</button></form></div>`,
  css: `.n{position:relative;display:flex;align-items:center;gap:18px;width:min(330px,92%);height:62px;padding:0 9px 0 20px}nav{display:flex;gap:14px;transition:opacity var(--t)}.s{position:absolute;right:9px;top:9px;display:flex;width:44px;height:44px;border-radius:22px;overflow:hidden;transition:width calc(var(--t)*1.3) cubic-bezier(.3,1.1,.4,1),background var(--t)}input{flex:1;outline:0;padding-left:18px;opacity:0;transition:opacity var(--t)}.ib{flex:none;border-radius:50%}
.n.o .s{width:calc(100% - 18px);background:var(--st)}.n.o input{opacity:1}.n.o nav{opacity:0}`,
  js: (r, { q, esc }) => {
    const n = q('.n'), i = q('input'), set = v => { n.classList.toggle('o', v); i.tabIndex = v ? 0 : -1; if (v) i.focus({ preventScroll: true }); };
    set(false);
    q('form').onsubmit = e => { e.preventDefault(); set(!n.classList.contains('o') || !!i.value); };
    r.addEventListener('click', e => { if (!q('.s').contains(e.target) && !i.value) set(false); });
    esc(() => { const was = n.classList.contains('o'); i.value = ''; set(false); return was; });
  } }
]);

/* ================= 선택·조절 ================= */
add('control', [
{ id: 'switch', t: '쫀득한 스위치', e: 'Toggle Switch', k: '토글 온오프', u: '누르는 즉시 적용되는 켜고 끄기 설정에',
  p: ['누르고 있는 동안 손잡이가 진행 방향으로 납작하게 늘어난다', '켜지면 손잡이가 반대쪽으로 미끄러지고 배경이 강조색으로 차오른다', '색만으로 구분하지 않도록 켜짐일 때 손잡이 안에 체크를 그린다', 'checkbox에 role="switch"를 붙이고 이름표 전체를 눌러도 바뀐다', '저장 버튼이 따로 있는 화면이라면 스위치 대신 체크박스를 쓴다'],
  html: `<div class="pn c"><label>새 글 알림<input type="checkbox" role="switch" checked></label><label>야간에는 조용히<input type="checkbox" role="switch"></label><label>위치 표시<input type="checkbox" role="switch"></label></div>`,
  css: `.c{width:min(280px,88%);padding:8px 18px}label{display:flex;align-items:center;justify-content:space-between;min-height:56px;cursor:pointer;font-weight:600}label+label{border-top:1px solid var(--line)}
input{appearance:none;position:relative;width:54px;height:32px;border-radius:16px;background:color-mix(in srgb,var(--sub) 45%,var(--sf));cursor:pointer;transition:background var(--t)}
input::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:13px;background:#fff;box-shadow:0 1px 4px #0004;transition:var(--t) cubic-bezier(.3,1.4,.5,1)}
input::before{content:"✓";position:absolute;z-index:1;right:9px;top:3px;font:800 15px/26px sans-serif;color:var(--a);opacity:0;transition:opacity var(--t)}
input:checked{background:var(--ac)}input:checked::after{left:25px}input:checked::before{opacity:1}label:active input::after{width:32px}label:active input:checked::after{left:19px}` },

{ id: 'segment', t: '미끄러지는 세그먼트', e: 'Segmented Control', u: '둘에서 다섯 가지 보기 방식을 바꿀 때',
  p: ['고른 칸 뒤에 흰 판이 있고, 다른 칸을 누르면 판이 그 자리로 미끄러진다', '누르고 있으면 판이 살짝 작아진다', '칸 너비는 모두 같게 하고 글자가 굵어져도 흔들리지 않게 한다', '좌우 화살표로 옮길 수 있고 role="radiogroup"으로 묶는다'],
  html: `<div class="c"><div class="s" role="radiogroup" aria-label="기간"><i></i><button role="radio" aria-checked="true">하루</button><button role="radio" aria-checked="false">한 주</button><button role="radio" aria-checked="false">한 달</button></div><p>걸음 수 <b>8,240</b></p></div>`,
  css: `.c{display:grid;justify-items:center;gap:20px}.s{--i:0;position:relative;display:grid;grid-template-columns:repeat(3,84px);padding:4px;border-radius:var(--r);background:color-mix(in srgb,var(--sub) 18%,var(--st))}i{position:absolute;left:4px;top:4px;bottom:4px;width:84px;border-radius:max(0px,var(--r) - 4px);background:var(--sf);box-shadow:0 1px 4px #0003;transform:translateX(calc(var(--i)*84px));transition:transform var(--t) cubic-bezier(.3,1.2,.4,1)}button{position:relative;height:44px;font-weight:600;color:var(--sub)}button[aria-checked=true]{color:var(--ink)}p b{font-size:22px;margin-left:6px;font-variant-numeric:tabular-nums}`,
  js: (r, { q, qa }) => {
    const bs = qa('button'), v = ['8,240', '51,306', '214,870'];
    const set = i => { bs.forEach((b, n) => { b.setAttribute('aria-checked', n === i); b.tabIndex = n === i ? 0 : -1; }); q('.s').style.setProperty('--i', i); q('p b').textContent = v[i]; };
    bs.forEach((b, i) => { b.onclick = () => set(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + 3) % 3; set(n); bs[n].focus(); } }; });
    set(0);
  } },

{ id: 'checks', t: '그려지는 체크박스', e: 'Checkbox with Select All', k: '전체 선택 indeterminate', u: '약관 동의, 할 일 목록, 여러 항목 고르기에',
  p: ['누르면 체크 선이 펜으로 긋듯 왼쪽 아래에서 오른쪽 위로 그려진다', '일부만 고르면 “모두 선택” 칸은 가로줄(indeterminate)로 바뀐다', '모두 선택을 누르면 아래 항목이 위에서부터 40ms 간격으로 차례로 체크된다', '글자를 눌러도 선택되고 줄 전체 높이는 44px 이상이다'],
  html: `<div class="pn c"><label class="a"><input type="checkbox">모두 선택</label><label><input type="checkbox" checked>이용약관 (필수)</label><label><input type="checkbox" checked>개인정보 처리 (필수)</label><label><input type="checkbox">소식 받기 (선택)</label></div>`,
  css: `.c{width:min(280px,88%);padding:6px 16px}label{display:flex;align-items:center;gap:12px;min-height:46px;cursor:pointer}.a{font-weight:700;border-bottom:1px solid var(--line)}
input{appearance:none;width:24px;height:24px;border-radius:min(8px,var(--r));box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--sub) 70%,transparent);cursor:pointer;display:grid;place-items:center;transition:background var(--t),box-shadow var(--t)}
input::after{content:"";width:16px;height:16px;background:var(--ai);clip-path:polygon(8% 48%,20% 36%,42% 58%,80% 16%,92% 28%,42% 82%);mask:linear-gradient(90deg,#000 50%,transparent 50%) 100% 0/200% 100%;transition:mask-position var(--t)}
input:checked,input:indeterminate{background:var(--ac);box-shadow:none}input:checked::after{mask-position:0 0}input:indeterminate::after{clip-path:inset(42% 8%);mask-position:0 0}`,
  js: (r, { qa }) => {
    const [a, ...o] = qa('input');
    const sync = () => { const n = o.filter(x => x.checked).length; a.checked = n === o.length; a.indeterminate = n > 0 && n < o.length; };
    a.onchange = () => { const v = a.checked; o.forEach((x, i) => setTimeout(() => { x.checked = v; if (i === o.length - 1) sync(); }, i * 60)); };
    o.forEach(x => { x.onchange = sync; }); sync();
  } },

{ id: 'radiocard', t: '카드형 라디오', e: 'Radio Cards', u: '배송 방법이나 요금제처럼 설명이 붙은 선택지 하나를 고를 때',
  p: ['선택지마다 이름, 설명, 가격을 담은 카드로 만들고 카드 전체를 누를 수 있게 한다', '고르면 테두리가 강조색 2px로 바뀌고 배경에 강조색이 8% 스민다', '라디오 점은 가운데에서 톡 튀어나온다', '테두리 굵기가 바뀌어도 안쪽 내용이 밀리지 않게 한다'],
  html: `<div class="c">${[['오늘 밤 도착', '저녁 7시 전 주문', '3,000원'], ['내일 도착', '가장 많이 골라요', '무료'], ['편의점에서 찾기', '집 근처 24시간', '무료']].map(([a, b, c], i) => `<label><input type="radio" ${i === 1 ? 'checked' : ''}><span><b>${a}</b><small>${b}</small></span><em>${c}</em></label>`).join('')}</div>`,
  css: `.c{display:grid;gap:8px;width:min(310px,90%)}label{display:flex;align-items:center;gap:12px;padding:10px 16px;border-radius:var(--r);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:var(--t)}span{flex:1;display:grid}b{line-height:1.4}small{color:var(--sub);font-size:14px}em{font-style:normal;font-weight:600}
input{appearance:none;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--sub) 70%,transparent);display:grid;place-items:center;transition:var(--t);cursor:pointer}input::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--ac);transform:scale(0);transition:transform var(--t) cubic-bezier(.3,1.8,.5,1)}input:checked{box-shadow:inset 0 0 0 2px var(--ac)}input:checked::after{transform:none}
label:has(:checked){box-shadow:inset 0 0 0 2px var(--ac);background:color-mix(in srgb,var(--ac) 8%,var(--sf))}`,
  js: (r, { qa }) => { const n = 'rc' + Math.random().toString(36).slice(2); const l = qa('input'), i = l.findIndex(x => x.checked); l.forEach(x => { x.name = n; }); l[i].checked = true; } },

{ id: 'slider', t: '말풍선 슬라이더', e: 'Slider with Value Bubble', u: '밝기, 가격, 온도처럼 대략적인 값을 고를 때',
  p: ['손잡이를 잡으면 위로 말풍선이 솟아 현재 값을 보여 주고 놓으면 가라앉는다', '빠르게 끌면 말풍선이 끌리는 반대쪽으로 기울어진다', '지나온 구간은 강조색, 남은 구간은 옅은 회색', '트랙 아무 곳이나 눌러도 그 값으로 이동하고 화살표 키로 1씩 움직인다'],
  html: `<div class="s"><output>24°</output><input type="range" min="16" max="30" value="24" aria-label="희망 온도"><p><span>16°</span><span>30°</span></p></div>`,
  css: `.s{position:relative;width:min(280px,84%);padding-top:36px}input{appearance:none;display:block;width:100%;height:28px;cursor:pointer;background:linear-gradient(90deg,var(--ac) var(--p),color-mix(in srgb,var(--sub) 30%,var(--st)) var(--p)) center/100% 8px no-repeat;border-radius:4px}
input::-webkit-slider-thumb{appearance:none;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 6px #0005,inset 0 0 0 7px #fff,inset 0 0 0 14px var(--a)}input::-moz-range-thumb{border:0;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 6px #0005,inset 0 0 0 7px #fff,inset 0 0 0 14px var(--a)}
output{position:absolute;left:calc(14px + (100% - 28px)*var(--n));bottom:64px;padding:6px 13px;border-radius:min(var(--r),18px);background:var(--ac);color:var(--ai);font-weight:750;font-size:18px;transform:translateX(-50%) rotate(var(--g,0deg)) scale(.8);transform-origin:50% 130%;opacity:.0;transition:transform var(--t) cubic-bezier(.3,1.6,.5,1),opacity var(--t)}
.s:active output,.s:focus-within output,.s:hover output{opacity:1;transform:translateX(-50%) rotate(var(--g,0deg))}p{display:flex;justify-content:space-between;color:var(--sub);font-size:14px;margin-top:4px}`,
  js: (r, { q }) => {
    const i = q('input'), s = q('.s'); let was = 24, id;
    const run = () => { const n = (i.value - 16) / 14; s.style.setProperty('--n', n); s.style.setProperty('--p', n * 100 + '%'); q('output').textContent = i.value + '°'; s.style.setProperty('--g', Math.max(-22, Math.min(22, (was - i.value) * 12)) + 'deg'); was = i.value; clearTimeout(id); id = setTimeout(() => s.style.setProperty('--g', '0deg'), 90); };
    i.oninput = run; run();
  } },

{ id: 'range', t: '양쪽 손잡이 범위', e: 'Dual Range Slider', k: '가격 필터', u: '최소와 최대 가격처럼 범위를 거를 때',
  p: ['손잡이 두 개 사이만 강조색으로 채운다', '두 손잡이는 서로 지나칠 수 없고 최소 간격을 지킨다', '위에는 가격대별 상품 수를 막대로 그려 범위 안의 막대만 진하게 보여 준다', '아래에 고른 범위와 해당 상품 수를 글로 적는다'],
  html: `<div class="c"><div class="h"></div><div class="t"><i></i><input type="range" min="0" max="20" value="5" aria-label="최소 가격"><input type="range" min="0" max="20" value="14" aria-label="최대 가격"></div><p><b></b><span class="tx"></span></p></div>`,
  css: `.c{width:min(290px,86%)}.h{display:flex;align-items:flex-end;gap:2px;height:84px;padding:0 13px}.h i{flex:1;border-radius:3px 3px 0 0;background:color-mix(in srgb,var(--sub) 28%,var(--st));transition:background var(--t)}.h i.o{background:var(--ac)}
.t{position:relative;height:28px}.t i{position:absolute;left:calc(13px + (100% - 26px)*var(--a1));right:calc(13px + (100% - 26px)*(1 - var(--b1)));top:11px;height:6px;background:var(--ac)}.t::before{content:"";position:absolute;inset:11px 0;border-radius:3px;background:color-mix(in srgb,var(--sub) 30%,var(--st))}
input{appearance:none;position:absolute;inset:0;width:100%;height:28px;pointer-events:none}input::-webkit-slider-thumb{appearance:none;pointer-events:auto;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 6px #0006;cursor:grab}input::-moz-range-thumb{pointer-events:auto;border:0;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 6px #0006;cursor:grab}p{display:flex;justify-content:space-between;align-items:baseline;margin-top:8px}`,
  js: (r, { q, qa }) => {
    const n = [1, 2, 4, 7, 9, 14, 18, 22, 25, 21, 24, 17, 13, 11, 8, 6, 5, 3, 2, 1], [a, b] = qa('input');
    q('.h').innerHTML = n.map(v => `<i style="height:${v * 4}%"></i>`).join('');
    const run = e => {
      if (+b.value - +a.value < 1) { if (e?.target === a) a.value = +b.value - 1; else b.value = +a.value + 1; }
      q('.t').style.setProperty('--a1', a.value / 20); q('.t').style.setProperty('--b1', b.value / 20);
      qa('.h i').forEach((x, i) => x.classList.toggle('o', i >= +a.value && i < +b.value));
      q('b').textContent = `${(a.value * 5000).toLocaleString('ko')}원에서 ${(b.value * 5000).toLocaleString('ko')}원`; q('.tx').textContent = n.slice(+a.value, +b.value).reduce((s, v) => s + v, 0) + '개';
    };
    a.oninput = b.oninput = run; run();
  } },

{ id: 'stars', t: '별점 매기기', e: 'Star Rating', u: '후기를 가볍게 시작하게 만들 때',
  p: ['커서를 올리면 왼쪽부터 그 별까지 미리 채워진다', '누르면 채워진 별이 왼쪽부터 50ms 간격으로 통통 튄다', '점수에 따라 “아쉬워요”에서 “최고예요”까지 말로도 보여 준다', '화살표 키로 점수를 바꿀 수 있고 같은 별을 다시 누르면 지워진다'],
  html: `<div class="c"><div class="s">${[1, 2, 3, 4, 5].map(n => `<button aria-label="${n}점">${I.star}</button>`).join('')}</div><p aria-live="polite">어떠셨어요?</p></div>`,
  css: `.c{display:grid;gap:12px;justify-items:center;font-weight:650;font-size:18px}.s{display:flex}button{width:52px;height:52px;display:grid;place-items:center;color:color-mix(in srgb,var(--sub) 60%,transparent)}svg{width:38px;height:38px;stroke-width:1.6;transition:fill .12s,color .12s}.o{color:#f0a800}.o svg{fill:#f0a800}.j svg{animation:star calc(var(--t)*1.8) cubic-bezier(.3,1.5,.5,1) backwards;animation-delay:calc(var(--i)*50ms)}
@keyframes star{40%{transform:translateY(-10px) scale(1.2) rotate(12deg)}}`,
  js: (r, { q, qa }) => {
    const b = qa('button'), say = ['어떠셨어요?', '아쉬워요', '그저 그래요', '괜찮아요', '좋아요', '최고예요']; let v = 0;
    const show = n => { b.forEach((x, i) => x.classList.toggle('o', i < n)); q('p').textContent = say[n]; };
    b.forEach((x, i) => {
      x.style.setProperty('--i', i); x.onpointerenter = () => show(i + 1);
      x.onclick = () => { v = v === i + 1 ? 0 : i + 1; show(v); b.forEach((y, j) => { y.classList.remove('j'); void y.offsetWidth; y.classList.toggle('j', j < v); }); };
      x.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) b[i + d]?.focus(); }; x.onfocus = () => show(i + 1);
    });
    q('.s').onpointerleave = () => show(v); q('.s').addEventListener('focusout', () => show(v));
  } },

{ id: 'swatch', t: '색상 고르기', e: 'Color Swatch Picker', u: '상품 색상 옵션이나 테마 색을 고를 때',
  p: ['색 동그라미를 누르면 바깥 고리가 벌어지며 선택을 표시한다', '위의 상품 그림도 고른 색으로 부드럽게 바뀐다', '색 이름을 항상 글자로 함께 적는다. 색을 구분하기 어려운 사람도 고를 수 있어야 한다', '품절된 색은 사선을 긋고 누르면 재입고 알림을 권한다'],
  html: `<div class="c"><svg viewBox="0 0 120 90" width="150"><path d="M22 34h64v34a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14z" fill="var(--k)"/><path d="M86 42h10a10 10 0 0 1 0 24H86" fill="none" stroke="var(--k)" stroke-width="7"/><path d="M22 34h64v6H22z" fill="#0002"/><path d="M42 24q-6-7 0-13M58 24q-6-7 0-13" stroke="var(--sub)" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></svg><p></p><div class="s"></div></div>`,
  css: `.c{--k:#d8573c;display:grid;justify-items:center;gap:8px;font-weight:650}.c svg path{transition:fill var(--t),stroke var(--t)}.s{display:flex;gap:10px}.s button{position:relative;width:44px;height:44px;border-radius:50%;background:var(--v);background-clip:content-box;padding:6px;box-shadow:inset 0 0 0 2px transparent;transition:var(--t) cubic-bezier(.3,1.6,.5,1)}.s .o{padding:5px;box-shadow:inset 0 0 0 2px var(--ink)}.s .z::after{content:"";position:absolute;left:4px;right:4px;top:21px;height:2.5px;background:var(--st);transform:rotate(-45deg)}`,
  js: (r, { q, qa }) => {
    const l = [['#d8573c', '벽돌'], ['#e8b84a', '유채'], ['#4f7f6a', '이끼'], ['#3f62c4', '쪽빛'], ['#8a7f84', '돌', 1]];
    q('.s').innerHTML = l.map(([c, n, z]) => `<button style="--v:${c}" class="${z ? 'z' : ''}" aria-label="${n}${z ? ' 품절' : ''}"></button>`).join('');
    const set = i => { if (l[i][2]) { q('p').textContent = `${l[i][1]} 색은 품절이에요`; return; } qa('.s button').forEach((b, n) => { b.classList.toggle('o', n === i); b.setAttribute('aria-pressed', n === i); }); q('.c').style.setProperty('--k', l[i][0]); q('p').textContent = l[i][1] + ' 머그'; };
    qa('.s button').forEach((b, i) => { b.onclick = () => set(i); }); set(0);
  } },

{ id: 'knob', t: '돌리는 다이얼', e: 'Rotary Knob', k: '노브 볼륨', u: '음향, 조명, 타이머처럼 기계를 다루는 느낌이 어울릴 때',
  p: ['다이얼을 원을 그리며 돌리면 눈금이 현재 값까지 강조색으로 켜진다', '회전 범위는 270도이고 양 끝에서 더 돌아가지 않는다', '값은 가운데에 크게 적는다', '휠과 화살표 키로도 조절할 수 있고 role="slider"와 aria-valuenow를 붙인다', '손잡이에는 위쪽에서 빛을 받은 듯한 아주 옅은 명암만 준다'],
  html: `<div class="k" role="slider" tabindex="0" aria-label="음량" aria-valuemin="0" aria-valuemax="100"><svg viewBox="0 0 200 200"></svg><i></i><b></b></div>`,
  css: `.k{position:relative;width:206px;height:206px;cursor:grab;touch-action:none;border-radius:50%;user-select:none}.k:active{cursor:grabbing}svg{position:absolute;inset:0}line{stroke:color-mix(in srgb,var(--sub) 40%,transparent);stroke-width:4;stroke-linecap:round;transition:stroke .1s}line.o{stroke:var(--ac)}
i{position:absolute;inset:34px;border-radius:50%;background:linear-gradient(var(--sf),color-mix(in srgb,var(--sf),var(--sub) 18%));box-shadow:0 8px 18px #0003,inset 0 0 0 1px var(--line);transform:rotate(var(--g))}i::after{content:"";position:absolute;left:calc(50% - 3px);top:10px;width:6px;height:20px;border-radius:3px;background:var(--ac)}b{position:absolute;inset:0;display:grid;place-items:center;font-size:36px;font-variant-numeric:tabular-nums;pointer-events:none}`,
  js: (r, { q, qa }) => {
    const k = q('.k'); let v = 38, last = null;
    q('svg').innerHTML = Array.from({ length: 31 }, (_, i) => `<line x1="100" y1="6" x2="100" y2="18" transform="rotate(${-135 + i * 9} 100 100)"/>`).join('');
    const set = n => { v = Math.max(0, Math.min(100, n)); k.style.setProperty('--g', -135 + v * 2.7 + 'deg'); q('b').textContent = Math.round(v); k.setAttribute('aria-valuenow', Math.round(v)); qa('line').forEach((l, i) => l.classList.toggle('o', i <= v * .3)); };
    const ang = e => { const c = k.getBoundingClientRect(); return Math.atan2(e.clientY - c.top - c.height / 2, e.clientX - c.left - c.width / 2) * 57.2958; };
    k.onpointerdown = e => { last = ang(e); k.setPointerCapture(e.pointerId); };
    k.onpointermove = e => { if (last === null) return; const a = ang(e); let d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a; set(v + d / 2.7); };
    k.onpointerup = k.onpointercancel = () => { last = null; };
    k.onkeydown = e => { const d = { ArrowUp: 2, ArrowRight: 2, ArrowDown: -2, ArrowLeft: -2 }[e.key]; if (d) { e.preventDefault(); set(v + d); } };
    set(v);
  } },

{ id: 'chips', t: '필터 칩', e: 'Filter Chips', u: '목록 위에서 조건 여러 개를 빠르게 켜고 끌 때',
  p: ['누르면 칩 왼쪽에서 체크가 밀려 나오며 칩이 그만큼 넓어진다', '켜진 칩은 강조색으로 채우고, 하나라도 켜지면 맨 앞에 “지우기”가 나타난다', '결과 수를 바로 옆에 적어 조건을 바꿀 때마다 갱신한다', '모바일에서는 한 줄로 두고 옆으로 밀어 본다'],
  html: `<div class="c"><div class="r">${['반려견 동반', '주차', '콘센트', '늦게까지', '테라스'].map((t, i) => `<button aria-pressed="${i === 1}">${I.check}<span>${t}</span></button>`).join('')}</div><p><b>12</b>곳이 맞아요 <button class="x">조건 지우기</button></p></div>`,
  css: `.c{width:min(310px,90%);display:grid;gap:18px}.r{display:flex;flex-wrap:wrap;gap:8px}.r button{display:flex;align-items:center;height:44px;padding:0 16px;border-radius:min(calc(var(--r)*2),22px);background:var(--sf);box-shadow:inset 0 0 0 1px var(--line);font-weight:600;transition:background var(--t),color var(--t)}.r svg{width:0;opacity:0;transition:var(--t) cubic-bezier(.3,1.3,.5,1)}
.r [aria-pressed=true]{background:var(--ac);color:var(--ai);box-shadow:none}.r [aria-pressed=true] svg{width:20px;opacity:1;margin-right:6px;margin-left:-4px}p b{font-size:22px}.x{min-height:44px;margin-left:8px;color:var(--sub);text-decoration:underline;text-underline-offset:4px;transition:opacity var(--t)}`,
  js: (r, { q, qa }) => {
    const b = qa('.r button'), run = () => { const n = b.filter(x => x.getAttribute('aria-pressed') === 'true').length; q('p b').textContent = [38, 12, 7, 4, 2, 1][n]; q('.x').style.opacity = n ? 1 : 0; };
    b.forEach(x => { x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); run(); }; });
    q('.x').onclick = () => { b.forEach(x => x.setAttribute('aria-pressed', 'false')); run(); }; run();
  } },

{ id: 'daynight', t: '해와 달 스위치', e: 'Day and Night Toggle', k: '다크모드 테마 전환', u: '밝은 화면과 어두운 화면을 바꾸는 순간을 즐겁게',
  p: ['낮에는 해와 구름, 밤에는 달과 별이 보이는 넓은 스위치를 만든다', '누르면 해가 반대쪽으로 굴러가며 달로 바뀌고 하늘색이 밤색으로 물든다', '구름은 아래로 내려가고 별은 위에서 하나씩 켜진다', '고른 값은 기억하고, 처음에는 기기 설정(prefers-color-scheme)을 따른다'],
  html: `<button class="b" role="switch" aria-checked="false" aria-label="어두운 화면"><s></s><s></s><s></s><em></em><i></i></button>`,
  css: `.b{position:relative;width:180px;height:80px;border-radius:40px;overflow:hidden;background:#7cc6f5;transition:background calc(var(--t)*2);box-shadow:inset 0 3px 8px #0003}
i{position:absolute;left:10px;top:10px;width:60px;height:60px;border-radius:50%;background:#ffd24a;box-shadow:inset -5px -5px 0 #f3ab22;transition:calc(var(--t)*2) cubic-bezier(.4,1.2,.5,1)}
em{position:absolute;right:6px;bottom:-22px;width:96px;height:44px;border-radius:30px;background:#fff;box-shadow:-34px 10px 0 4px #fff,20px -14px 0 0 #ffffffb0;transition:transform calc(var(--t)*2)}
s{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff;opacity:0;transform:translateY(-16px);transition:calc(var(--t)*1.6)}s:nth-of-type(1){left:34px;top:22px}s:nth-of-type(2){left:62px;top:46px;transition-delay:80ms}s:nth-of-type(3){left:86px;top:20px;transition-delay:160ms}
.b[aria-checked=true]{background:#1d1f4e}.b[aria-checked=true] i{left:110px;background:#eceaf6;box-shadow:inset -14px -4px 0 #bdb9d6;transform:rotate(-30deg)}.b[aria-checked=true] em{transform:translateY(60px)}.b[aria-checked=true] s{opacity:1;transform:none}`,
  js: (r, { q }) => { q('.b').onclick = e => { const b = e.currentTarget; b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); }; } },

{ id: 'wheel', t: '굴려서 고르는 시간', e: 'Wheel Picker', k: '휠 타임피커 ios', u: '모바일에서 시간이나 생년월일을 고를 때',
  p: ['오전·오후, 시, 분이 각각 세로로 굴러가는 바퀴 세 개로 되어 있다', '손을 놓으면 가장 가까운 값이 가운데 띠에 딱 맞게 멈춘다(scroll-snap)', '가운데에서 멀어질수록 글자가 작아지고 옅어지며 뒤로 눕는다', '값을 누르면 그 값이 가운데로 굴러온다', '데스크톱에서는 위아래 화살표 키로도 바꿀 수 있다'],
  html: `<div class="c"><div class="pn k"><i></i>${[['오전', '오후'], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']].map(l => `<ul tabindex="0">${l.map(v => `<li>${v}</li>`).join('')}</ul>`).join('')}</div><p></p></div>`,
  css: `.c{display:grid;justify-items:center;gap:12px;font-weight:650}.k{position:relative;display:flex;height:180px;padding:0 14px;overflow:hidden}.k i{position:absolute;left:8px;right:8px;top:70px;height:40px;border-radius:calc(var(--r)*.7);background:color-mix(in srgb,var(--ac) 14%,transparent)}
ul{position:relative;width:72px;overflow-y:auto;scroll-snap-type:y mandatory;padding:70px 0;scrollbar-width:none;text-align:center;font-size:22px;font-variant-numeric:tabular-nums;border-radius:8px}li{height:40px;line-height:40px;scroll-snap-align:center;cursor:pointer}`,
  js: (r, { q, qa }) => {
    const u = qa('ul'), idx = l => Math.max(0, Math.min(l.children.length - 1, Math.round(l.scrollTop / 40)));
    const draw = l => { [...l.children].forEach((x, i) => { const d = i - l.scrollTop / 40; x.style.transform = `perspective(200px) rotateX(${Math.max(-60, Math.min(60, d * -22))}deg)`; x.style.opacity = Math.max(.15, 1 - Math.abs(d) * .38); }); q('p').textContent = u.map((x, n) => x.children[idx(x)].textContent + ['', '시', '분'][n]).join(' '); };
    u.forEach((l, n) => { l.onscroll = () => draw(l); l.onclick = e => { const i = [...l.children].indexOf(e.target); if (i >= 0) l.scrollTo({ top: i * 40, behavior: 'smooth' }); }; l.onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); l.scrollTo({ top: (idx(l) + d) * 40, behavior: 'smooth' }); } }; l.scrollTop = [1, 6, 6][n] * 40; });
    u.forEach(draw);
  } }
]);
