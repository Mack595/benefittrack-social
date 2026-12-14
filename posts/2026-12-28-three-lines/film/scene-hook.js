const { seg, eo, eob, eio, lerp } = kit;
// Hook: the question is on screen from frame 0. At 0.4 s "client" turns green and a short underline grows;
// at 1.3 s a green speech-bubble card lands below: "Start with three lines."
kit.scene('hook', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">FOR BROKERS</p>' +
      '<h1 class="hook">Introducing BenefitTrack to a <span class="hk-hl" style="position:relative">client?<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span></h1></div>' +
      '<div class="glass t-green hk-bub" style="left:80px;top:1080px;width:760px;padding:40px 48px;opacity:0;border-bottom-left-radius:6px">' +
      '<div class="card-title" style="font-size:60px;font-family:Geist-Black;letter-spacing:-1px">Start with three lines.</div></div></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), bub: q('.hk-bub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    const p = seg(t, 1.3, 1.7);
    this.bub.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.bub.style.transform = 'translateY(' + lerp(50, 0, eob(p, 1.2)).toFixed(1) + 'px)';
  },
});
