const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: a 2x2 grid of glass tiles, each with a green check, snapping in one by one.
kit.scene('print', {
  init(kit) {
    const tiles = [
      ['t-blue', 'Data never sold.'],
      ['t-green', 'Booklet not stored.'],
      ['t-teal', 'PIPEDA compliant.'],
      ['t-blue', 'Built in Canada.'],
    ];
    let body = '';
    tiles.forEach((r, i) => {
      const x = 80 + (i % 2) * 450, y = 660 + Math.floor(i / 2) * 400;
      body += '<div class="glass pr-tile ' + r[0] + '" style="left:' + x + 'px;top:' + y + 'px;width:410px;height:350px;padding:40px 36px;display:flex;flex-direction:column;justify-content:space-between">' +
        '<div style="width:96px;height:96px;border-radius:48px;background:var(--main);display:flex;align-items:center;justify-content:center"><svg width="52" height="52" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0F1729" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
        '<div class="card-title" style="font-size:50px;font-family:Geist-Black;letter-spacing:-1px">' + r[1] + '</div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="pr-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line pr-line">The <span style="color:var(--main)">fine print.</span></h2><p class="sub pr-sub">Still free for employees.</p></div>' +
      body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.pr-cam'), line: q('.pr-line'), sub: q('.pr-sub'), tiles: [...kit.stage.querySelectorAll('.pr-tile')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    this.tiles.forEach((r, i) => {
      const k = seg(t, 0.5 + i * 0.6, 0.9 + i * 0.6);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'scale(' + lerp(0.92, 1, eo(k)).toFixed(3) + ')';
    });
  },
});
