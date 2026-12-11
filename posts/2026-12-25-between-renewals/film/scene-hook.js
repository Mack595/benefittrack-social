const { seg, eo, eob, eio, lerp } = kit;
// Hook: the question is on screen from frame 0, with a "Renewal" pill below it.
// At 0.4 s "between" turns green and a dashed gap line grows down; at 1.3 s a second "Renewal" pill lands at its end.
kit.scene('hook', {
  init(kit) {
    const pill = (cls, top, extra) => '<div class="glass t-blue chip ' + cls + '" style="position:absolute;left:80px;top:' + top + 'px;border-radius:60px;' + (extra || '') + '"><span style="width:22px;height:22px;border-radius:11px;background:var(--accent)"></span>Renewal</div>';
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">FOR BROKERS</p>' +
      '<h1 class="hook">What do your clients see <span class="hk-hl">between</span> renewals?</h1></div>' +
      pill('hk-p1', 900) +
      '<div class="hk-gap" style="position:absolute;left:128px;top:1010px;width:0;height:290px;border-left:5px dashed color-mix(in srgb, var(--second) 45%, transparent);transform-origin:top;transform:scaleY(0)"></div>' +
      pill('hk-p2', 1310, 'opacity:0') + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), gap: q('.hk-gap'), p2: q('.hk-p2') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.gap.style.transform = 'scaleY(' + eo(seg(t, 0.4, 1.3)).toFixed(3) + ')';
    const p = seg(t, 1.3, 1.65);
    this.p2.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.p2.style.transform = 'translateY(' + lerp(50, 0, eob(p, 1.2)).toFixed(1) + 'px)';
  },
});
