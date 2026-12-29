const { seg, eo, eob, eio, lerp } = kit;
// Hook: the statement is on screen from frame 0. At 0.4 s "paid for." turns green and an underline grows;
// at 1.3 s four check chips (example paramedical categories) snap into a 2x2 grid.
const chip = (cls, tone, txt, x, y) =>
  '<div class="glass ' + tone + ' ' + cls + '" style="left:' + x + 'px;top:' + y + 'px;width:400px;height:130px;display:flex;align-items:center;gap:18px;padding:0 28px;opacity:0">' +
  '<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:58px;height:58px;border-radius:29px;background:var(--main);color:var(--ground);font-family:Geist-Black;font-size:38px">✓</span>' +
  '<span style="font-family:Geist-Bold;font-size:44px;white-space:nowrap">' + txt + '</span></div>';
kit.scene('hook', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">YOUR BENEFITS</p>' +
      '<h1 class="hook">Your benefits are already <span class="hk-hl" style="position:relative">paid for.<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span></h1></div>' +
      chip('hk-c', 't-blue', 'Massage', 80, 1060) + chip('hk-c', 't-green', 'Physio', 510, 1060) +
      chip('hk-c', 't-teal', 'Vision', 80, 1220) + chip('hk-c', 't-blue', 'Counselling', 510, 1220) + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), chips: [...kit.stage.querySelectorAll('.hk-c')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    this.chips.forEach((el, i) => {
      const p = seg(t, 1.3 + i * 0.15, 1.7 + i * 0.15);
      el.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
      el.style.transform = 'translateY(' + lerp(70, 0, eob(p, 1.15)).toFixed(1) + 'px)';
    });
  },
});
