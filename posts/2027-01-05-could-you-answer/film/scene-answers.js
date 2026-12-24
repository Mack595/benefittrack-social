const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: each question gets its answer. Three glass cards, question small on top, answer in bold below,
// with a green check, gliding in from the right one by one.
kit.scene('answers', {
  init(kit) {
    const rows = [
      ['t-blue', 'What’s covered?', 'Your plan, in plain language.'],
      ['t-green', 'What’s the limit?', 'Limits, category by category.'],
      ['t-teal', 'When does it reset?', 'Reset dates, and a reminder first.'],
    ];
    const tick = '<span style="flex:none;width:56px;height:56px;border-radius:28px;background:var(--main);display:inline-flex;align-items:center;justify-content:center"><svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#0F1729" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
    let body = '';
    rows.forEach((r, i) => {
      body += '<div class="glass an-row ' + r[0] + '" style="left:80px;top:' + (660 + i * 260) + 'px;width:840px;padding:30px 36px;display:flex;align-items:center;gap:28px">' + tick +
        '<div><div class="card-sub">' + r[1] + '</div><div class="card-title" style="margin-top:6px">' + r[2] + '</div></div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="an-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line an-line">Now you <span style="color:var(--main)">can.</span></h2><p class="sub an-sub">BenefitTrack reads the booklet for you.</p></div>' +
      body + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.an-cam'), line: q('.an-line'), sub: q('.an-sub'), rows: [...kit.stage.querySelectorAll('.an-row')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.5 + i * 0.6, 0.95 + i * 0.6);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(60, 0, eo(k)).toFixed(1) + 'px)';
    });
  },
});
