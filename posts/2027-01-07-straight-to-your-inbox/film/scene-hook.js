const { seg, eo, eob, eio, lerp } = kit;
// Hook: the line is on screen from frame 0. At 0.4 s "inbox." turns green and an underline grows;
// at 1.3 s a green glass envelope lands below with a small "New" pill.
kit.scene('hook', {
  init(kit) {
    const env = '<svg width="420" height="290" viewBox="0 0 420 290"><rect x="6" y="6" width="408" height="278" rx="28" fill="none" stroke="#48BE5C" stroke-width="8"/><path d="M24 30 L210 160 L396 30" fill="none" stroke="#48BE5C" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></svg>';
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">NOT ANOTHER APP</p>' +
      '<h1 class="hook">Your benefits, straight to your <span class="hk-hl" style="position:relative">inbox.<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span></h1></div>' +
      '<div class="glass t-green hk-env" style="left:80px;top:1040px;width:560px;height:400px;display:flex;align-items:center;justify-content:center;opacity:0">' + env +
      '<div class="chip hk-new" style="position:absolute;right:-60px;top:-36px;border-radius:40px;background:var(--main);color:#0F1729;font-family:Geist-Bold;padding:16px 32px">New</div></div></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), env: q('.hk-env'), nw: q('.hk-new') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    const p = seg(t, 1.3, 1.7);
    this.env.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.env.style.transform = 'translateY(' + lerp(50, 0, eob(p, 1.2)).toFixed(1) + 'px)';
    const n = eo(seg(t, 1.75, 2.1));
    this.nw.style.opacity = n.toFixed(3);
    this.nw.style.transform = 'scale(' + lerp(0.6, 1, n).toFixed(3) + ')';
  },
});
