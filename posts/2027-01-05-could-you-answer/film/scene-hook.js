const { seg, eo, eob, eio, lerp } = kit;
// Hook: the question is on screen from frame 0. At 0.4 s "answer" turns green and an underline grows;
// from 1.3 s three tilted question notes (blue, green, teal) drop in below, one by one.
kit.scene('hook', {
  init(kit) {
    const notes = [
      ['t-blue', 'What’s covered?', 80, 1010, -3],
      ['t-green', 'What’s the limit?', 300, 1170, 2],
      ['t-teal', 'When does it reset?', 120, 1330, -1.5],
    ];
    let body = '';
    notes.forEach((n) => {
      body += '<div class="glass chip hk-n ' + n[0] + '" style="position:absolute;left:' + n[2] + 'px;top:' + n[3] + 'px;opacity:0" data-rot="' + n[4] + '">' + n[1] + '</div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">YOUR PLAN</p>' +
      '<h1 class="hook">Could you <span class="hk-hl" style="position:relative">answer<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span> these about your plan?</h1></div>' +
      body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), notes: [...kit.stage.querySelectorAll('.hk-n')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    this.notes.forEach((el, i) => {
      const p = seg(t, 1.3 + i * 0.3, 1.7 + i * 0.3);
      el.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
      el.style.transform = 'translateY(' + lerp(50, 0, eob(p, 1.2)).toFixed(1) + 'px) rotate(' + el.dataset.rot + 'deg)';
    });
  },
});
