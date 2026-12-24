const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: a vertical timeline. A green line grows downward; at each stop a filled step circle
// (blue, green, teal) pops in with the step name and one short line beside it. No cards.
kit.scene('steps', {
  init(kit) {
    const steps = [
      ['t-blue', 'Drop in your booklet.', 'See what’s covered, in plain language.'],
      ['t-green', 'Choose what matters.', 'Limits and reset dates for what you use.'],
      ['t-teal', 'Get a useful reminder.', 'By email, with the next step toward care.'],
    ];
    let body = '';
    steps.forEach((s, i) => {
      body += '<div class="st-row" style="position:absolute;left:80px;top:' + (660 + i * 270) + 'px;display:flex;align-items:flex-start;gap:36px">' +
        '<div class="step ' + s[0] + '" style="flex:none;background:var(--tone);box-shadow:0 0 40px color-mix(in srgb, var(--tone) 45%, transparent)">' + (i + 1) + '</div>' +
        '<div style="width:720px;padding-top:6px"><div class="card-title" style="font-size:54px;font-family:Geist-Black;letter-spacing:-1px">' + s[1] + '</div><div class="card-sub" style="margin-top:10px;font-size:36px">' + s[2] + '</div></div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="st-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line st-line">Easier to <span style="color:var(--main)">use.</span></h2><p class="sub st-sub">Free for employees.</p></div>' +
      '<div class="st-track" style="position:absolute;left:125px;top:710px;width:6px;height:560px;border-radius:3px;background:var(--main);transform-origin:top;transform:scaleY(0)"></div>' +
      body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.st-cam'), line: q('.st-line'), sub: q('.st-sub'), track: q('.st-track'), rows: [...kit.stage.querySelectorAll('.st-row')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    this.track.style.transform = 'scaleY(' + eio(seg(t, 0.5, 2.0)).toFixed(3) + ')';
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.5 + i * 0.65, 0.95 + i * 0.65);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(50, 0, eo(k)).toFixed(1) + 'px)';
    });
  },
});
