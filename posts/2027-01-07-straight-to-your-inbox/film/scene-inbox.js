const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: dashboard vs email. A dim grid of dashboard tiles fades back and gets a soft cross;
// then two green-check glass rows glide in: what arrives by email, and when.
kit.scene('inbox', {
  init(kit) {
    let tiles = '';
    for (let i = 0; i < 6; i++) {
      const x = 80 + (i % 3) * 190, y = 640 + Math.floor(i / 3) * 150;
      tiles += '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:170px;height:130px;border-radius:18px;border:3px solid color-mix(in srgb, var(--second) 30%, transparent);background:color-mix(in srgb, var(--second) 6%, transparent)"><div style="margin:22px 0 0 20px;width:' + (60 + (i * 37) % 70) + 'px;height:12px;border-radius:6px;background:color-mix(in srgb, var(--second) 30%, transparent)"></div><div style="margin:14px 0 0 20px;width:90px;height:34px;border-radius:8px;background:color-mix(in srgb, var(--second) 18%, transparent)"></div></div>';
    }
    const cross = '<svg class="ib-x" width="560" height="290" viewBox="0 0 560 290" style="position:absolute;left:80px;top:640px"><path class="ib-x1" d="M20 20 L540 270" stroke="#C7D6EE" stroke-width="10" stroke-linecap="round" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path class="ib-x2" d="M540 20 L20 270" stroke="#C7D6EE" stroke-width="10" stroke-linecap="round" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>';
    const tick = '<span style="flex:none;width:56px;height:56px;border-radius:28px;background:var(--main);display:inline-flex;align-items:center;justify-content:center"><svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0F1729" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
    const rows = [
      ['t-green', 'Summaries and reminders', 'Arrive by email.'],
      ['t-teal', 'On your schedule', 'At the frequency you choose.'],
    ];
    let body = '';
    rows.forEach((r, i) => {
      body += '<div class="glass ib-row ' + r[0] + '" style="left:80px;top:' + (1020 + i * 220) + 'px;width:840px;padding:28px 36px;display:flex;align-items:center;gap:28px">' + tick +
        '<div><div class="card-title">' + r[1] + '</div><div class="card-sub" style="margin-top:6px">' + r[2] + '</div></div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="ib-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line ib-line">Not another <span style="color:var(--main)">dashboard.</span></h2></div>' +
      '<div class="ib-dash" style="position:absolute;inset:0">' + tiles + '</div>' + cross + body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.ib-cam'), line: q('.ib-line'), dash: q('.ib-dash'), x1: q('.ib-x1'), x2: q('.ib-x2'), rows: [...kit.stage.querySelectorAll('.ib-row')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const d = eo(seg(t, 0.1, 0.5));
    this.dash.style.opacity = (d * lerp(1, 0.45, eo(seg(t, 0.9, 1.4)))).toFixed(3);
    this.x1.style.strokeDashoffset = (1 - eo(seg(t, 0.8, 1.1))).toFixed(3);
    this.x2.style.strokeDashoffset = (1 - eo(seg(t, 1.0, 1.3))).toFixed(3);
    this.rows.forEach((r, i) => {
      const k = seg(t, 1.4 + i * 0.6, 1.85 + i * 0.6);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(60, 0, eo(k)).toFixed(1) + 'px)';
    });
  },
});
