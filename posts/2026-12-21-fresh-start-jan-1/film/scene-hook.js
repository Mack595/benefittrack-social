const { seg, eo, eob, eio, lerp } = kit;
// Hook: the statement and a calendar tile reading DEC 31 are on screen from frame 0.
// At 0.4 s "fresh" turns green and the tile hard-cuts to JAN 1 (green); at 1.3 s a pill snaps in:
// categories reset on different schedules.
kit.scene('hook', {
  init(kit) {
    const tile = (cls, tone, mon, day, op) =>
      '<div class="glass ' + tone + ' ' + cls + '" style="left:80px;top:900px;width:300px;height:300px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:color-mix(in srgb, var(--ink) 84%, transparent);opacity:' + op + '">' +
      '<div class="eyebrow" style="font-size:38px">' + mon + '</div><div style="font-family:Geist-Black;font-size:150px;line-height:1;letter-spacing:-4px">' + day + '</div></div>';
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">NEW PLAN YEAR</p>' +
      '<h1 class="hook" style="font-size:128px">Some limits may start <span class="hk-hl">fresh</span> Jan 1.</h1></div>' +
      tile('hk-dec', 't-blue', 'DEC', '31', 1) + tile('hk-jan', 't-green', 'JAN', '1', 0) +
      '<div class="card-sub hk-note" style="position:absolute;left:430px;top:960px;width:510px;font-size:38px;line-height:1.3;color:var(--second)">Some categories may reset Dec 31.</div>' +
      '<div class="glass t-teal hk-pill" style="left:80px;top:1270px;width:860px;padding:30px 40px;font-family:Geist-SemiBold;font-size:44px;line-height:1.2;opacity:0">Not every category resets on the same day.</div>' +
      '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), dec: q('.hk-dec'), jan: q('.hk-jan'), pill: q('.hk-pill') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    const flipped = t >= 0.4;
    this.hl.style.color = flipped ? '#48BE5C' : '#FAFAF7';
    this.dec.style.opacity = flipped ? '0' : '1';
    this.jan.style.opacity = flipped ? '1' : '0';
    this.jan.style.transform = 'scale(' + (flipped ? lerp(1.08, 1, eo(seg(t, 0.4, 0.7))) : 1).toFixed(3) + ')';
    const p = seg(t, 1.3, 1.65);
    this.pill.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.pill.style.transform = 'translateY(' + lerp(40, 0, eob(p, 1.2)).toFixed(1) + 'px)';
  },
});
