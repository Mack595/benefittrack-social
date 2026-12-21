const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: four staggered glass chips (blue, green, teal, blue), each with a green check, gliding up one by one.
kit.scene('chips', {
  init(kit) {
    const chips = [
      ['t-blue', 'Coverage in plain language', 0],
      ['t-green', 'Limits and reset dates', 70],
      ['t-teal', 'Reminders by email', 20],
      ['t-blue', 'The next step toward care', 90],
    ];
    const tick = '<span style="flex:none;width:56px;height:56px;border-radius:28px;background:var(--main);display:inline-flex;align-items:center;justify-content:center"><svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0F1729" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
    let body = '';
    chips.forEach((c, i) => {
      body += '<div class="glass chip ch-c ' + c[0] + '" style="position:absolute;left:' + (80 + c[2]) + 'px;top:' + (700 + i * 175) + 'px">' + tick + c[1] + '</div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="ch-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line ch-line">A plan you can <span style="color:var(--main)">use.</span></h2><p class="sub ch-sub">Free for employees. On the schedule you choose.</p></div>' +
      body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.ch-cam'), line: q('.ch-line'), sub: q('.ch-sub'), chips: [...kit.stage.querySelectorAll('.ch-c')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    this.chips.forEach((c, i) => {
      const k = seg(t, 0.6 + i * 0.5, 1.0 + i * 0.5);
      c.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      c.style.transform = 'translateY(' + lerp(40, 0, eo(k)).toFixed(1) + 'px)';
    });
  },
});
