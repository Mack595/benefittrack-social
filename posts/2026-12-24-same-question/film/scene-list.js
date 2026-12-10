const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: a checklist of what each employee can look up in BenefitTrack, one row at a time,
// then one line of trust facts.
kit.scene('list', {
  init(kit) {
    const check = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F1729" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const rows = ['What’s covered, in plain language', 'Limits and reset dates', 'A reminder by email'];
    let body = '';
    rows.forEach((r) => {
      body += '<div class="ls-row" style="display:flex;align-items:center;gap:30px;padding:30px 0">' +
        '<div style="flex:none;width:76px;height:76px;border-radius:38px;background:var(--main);display:flex;align-items:center;justify-content:center">' + check + '</div>' +
        '<div class="card-title" style="font-size:48px">' + r + '</div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="ls-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line ls-line">Your team can <span style="color:var(--main)">look</span> it up.</h2></div>' +
      '<div style="position:absolute;left:80px;top:700px;width:860px">' + body + '</div>' +
      '<p class="sub ls-sub" style="position:absolute;left:80px;top:1300px;width:860px;margin:0">Free for employees. Data never sold.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.ls-cam'), line: q('.ls-line'), rows: [...kit.stage.querySelectorAll('.ls-row')], sub: q('.ls-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.4))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.45 + i * 0.5, 0.85 + i * 0.5);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(50, 0, eo(k)).toFixed(1) + 'px)';
    });
    const s = eo(seg(t, 2.2, 2.6));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
