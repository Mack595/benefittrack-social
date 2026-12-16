const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: three rounded pill chips, stepped down and to the right (blue, green, teal), each with a check:
// who BenefitTrack partners with. Then "Free for employees." settles below.
kit.scene('partners', {
  init(kit) {
    const chips = [['t-blue', 'Benefits advisors'], ['t-green', 'Third-party administrators'], ['t-teal', 'Employers']];
    let body = '';
    chips.forEach((c, i) => {
      body += '<div class="glass chip pt-chip ' + c[0] + '" style="position:absolute;left:' + (80 + i * 40) + 'px;top:' + (700 + i * 190) + 'px;border-radius:70px;padding:30px 44px 30px 30px;font-size:50px">' +
        '<span style="flex:none;width:76px;height:76px;border-radius:38px;background:var(--tone);display:flex;align-items:center;justify-content:center"><svg width="42" height="42" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0F1729" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' + c[1] + '</div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="pt-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line pt-line">Built to <span style="color:var(--main)">partner</span> with:</h2></div>' +
      body +
      '<p class="sub pt-sub" style="position:absolute;left:80px;top:1320px;width:860px;margin:0">Free for employees. Data never sold.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.pt-cam'), line: q('.pt-line'), chips: [...kit.stage.querySelectorAll('.pt-chip')], sub: q('.pt-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.chips.forEach((r, i) => {
      const k = seg(t, 0.45 + i * 0.55, 0.85 + i * 0.55);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(60, 0, eo(k)).toFixed(1) + 'px)';
    });
    const s = eo(seg(t, 2.3, 2.7));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
