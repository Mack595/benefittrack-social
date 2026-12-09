const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: one example coverage card (clearly labelled as an example) fills in row by row:
// covered, limit, left, resets. Then one line: straight from your booklet.
kit.scene('answer', {
  init(kit) {
    const rows = [['Covered', 'Yes'], ['Limit', '$500 per year'], ['Left', '$320'], ['Resets', 'Dec 31']];
    let body = '';
    rows.forEach((r, i) => {
      body += '<div class="an-row" style="display:flex;justify-content:space-between;align-items:center;padding:26px 0;border-top:2px solid color-mix(in srgb, var(--second) 16%, transparent)">' +
        '<div class="card-sub" style="font-size:38px">' + r[0] + '</div><div class="card-title" style="font-size:48px;' + (i === 2 ? 'color:var(--main)' : '') + '">' + r[1] + '</div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="an-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line an-line">The answer, in <span style="color:var(--main)">plain</span> language.</h2></div>' +
      '<div class="glass t-teal an-card" style="left:80px;top:620px;width:860px;padding:36px 48px 20px;background:color-mix(in srgb, var(--ink) 84%, transparent)">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:18px"><div class="card-title" style="font-size:54px;font-family:Geist-Black">Physiotherapy</div><div class="eyebrow" style="font-size:26px">EXAMPLE</div></div>' +
      body + '</div>' +
      '<p class="sub an-sub" style="position:absolute;left:80px;top:1330px;width:860px;margin:0">Straight from your booklet. No digging.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.an-cam'), line: q('.an-line'), card: q('.an-card'), rows: [...kit.stage.querySelectorAll('.an-row')], sub: q('.an-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.4))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const c = seg(t, 0.15, 0.55);
    this.card.style.opacity = Math.min(1, eo(c) * 1.6).toFixed(3);
    this.card.style.transform = 'translateY(' + lerp(50, 0, eob(c, 1.2)).toFixed(1) + 'px)';
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.5 + i * 0.45, 0.9 + i * 0.45);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(50, 0, eo(k)).toFixed(1) + 'px)';
    });
    const s = eo(seg(t, 2.4, 2.8));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
