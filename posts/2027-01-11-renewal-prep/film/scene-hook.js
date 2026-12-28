const { seg, eo, eob, eio, lerp } = kit;
// Hook: the question is on screen from frame 0. At 0.4 s "list" turns green and an underline grows;
// at 1.3 s two file-divider tabs ("Rates", "Quotes") slide up into a renewal file.
const tab = (cls, tone, label, top) =>
  '<div class="' + cls + '" style="position:absolute;left:80px;top:' + top + 'px;width:820px;opacity:0">' +
  '<div class="glass ' + tone + '" style="position:relative;width:300px;height:74px;border-radius:24px 24px 0 0;border-bottom:none;padding:16px 30px;box-shadow:none"><div class="eyebrow" style="font-size:28px;letter-spacing:4px;color:var(--second)">' + label + '</div></div>' +
  '<div class="glass ' + tone + '" style="position:relative;width:820px;height:130px;border-radius:0 30px 30px 30px;margin-top:-3px"></div></div>';
kit.scene('hook', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">FOR BROKERS</p>' +
      '<h1 class="hook">What’s on your renewal prep <span class="hk-hl" style="position:relative">list?<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span></h1></div>' +
      tab('hk-t1', 't-blue', 'RATES', 1060) + tab('hk-t2', 't-teal', 'QUOTES', 1200) + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), tabs: [q('.hk-t1'), q('.hk-t2')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    this.tabs.forEach((el, i) => {
      const p = seg(t, 1.3 + i * 0.25, 1.7 + i * 0.25);
      el.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
      el.style.transform = 'translateY(' + lerp(90, 0, eob(p, 1.15)).toFixed(1) + 'px)';
    });
  },
});
