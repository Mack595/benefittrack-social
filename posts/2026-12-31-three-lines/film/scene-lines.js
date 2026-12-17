const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: three numbered glass cards (blue, green, teal), the three lines to say. Each glides in from the right.
kit.scene('lines', {
  init(kit) {
    const rows = [
      ['t-blue', 'Your plan, in plain language.', 'What’s covered, limits, reset dates.'],
      ['t-green', 'Reminders by email.', 'At the frequency you choose.'],
      ['t-teal', 'Free for employees.', 'Data never sold. Built in Canada.'],
    ];
    let body = '';
    rows.forEach((r, i) => {
      body += '<div class="ln-row" style="position:absolute;left:80px;top:' + (640 + i * 250) + 'px;display:flex;align-items:center;gap:30px">' +
        '<div class="step ' + r[0] + '" style="flex:none;background:var(--tone)">' + (i + 1) + '</div>' +
        '<div class="glass ' + r[0] + '" style="position:relative;width:740px;padding:28px 36px"><div class="card-title">' + r[1] + '</div><div class="card-sub" style="margin-top:8px">' + r[2] + '</div></div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="ln-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line ln-line">Three lines. <span style="color:var(--main)">Easy to say.</span></h2></div>' +
      body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.ln-cam'), line: q('.ln-line'), rows: [...kit.stage.querySelectorAll('.ln-row')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.5 + i * 0.6, 0.95 + i * 0.6);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(60, 0, eo(k)).toFixed(1) + 'px)';
    });
  },
});
