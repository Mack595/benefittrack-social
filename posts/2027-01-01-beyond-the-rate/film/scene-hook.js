const { seg, eo, eob, eio, lerp } = kit;
// Hook: the question is on screen from frame 0. At 0.4 s "remember?" turns green and an underline grows;
// at 1.3 s a blue "Rate" pill lands below, then a green "+ what employees use" pill beside it.
kit.scene('hook', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">FOR BROKERS</p>' +
      '<h1 class="hook">Beyond the rate, what will your clients <span class="hk-hl" style="position:relative">remember?<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span></h1></div>' +
      '<div class="glass t-blue chip hk-p1" style="position:absolute;left:80px;top:1240px;opacity:0">Rate</div>' +
      '<div class="glass t-green chip hk-p2" style="position:absolute;left:296px;top:1240px;opacity:0">+ what employees use</div></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), p1: q('.hk-p1'), p2: q('.hk-p2') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    [[this.p1, 1.3], [this.p2, 1.7]].forEach(([el, s]) => {
      const p = seg(t, s, s + 0.4);
      el.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
      el.style.transform = 'translateY(' + lerp(50, 0, eob(p, 1.2)).toFixed(1) + 'px)';
    });
  },
});
