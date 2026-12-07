const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: know what resets, and when. A checklist of what BenefitTrack shows; each row ticks in turn.
kit.scene('check', {
  init(kit) {
    const rows = [
      ['t-blue', 'var(--accent)', 'What’s covered, in plain language'],
      ['t-green', 'var(--main)', 'Your limits and reset dates'],
      ['t-teal', 'var(--teal)', 'Reminders on the schedule you choose'],
    ];
    const tick = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F1729" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    let html = '';
    rows.forEach(([tone, col, label], i) => {
      html += '<div class="glass ' + tone + ' ck-row" style="left:80px;top:' + (780 + i * 170) + 'px;width:860px;height:140px;padding:0 36px;display:flex;align-items:center;gap:30px;background:color-mix(in srgb, var(--ink) 84%, transparent);opacity:0">' +
        '<div class="ck-tick" style="flex:none;width:72px;height:72px;border-radius:36px;background:' + col + ';display:flex;align-items:center;justify-content:center;opacity:0">' + tick + '</div>' +
        '<div class="card-title" style="font-size:44px">' + label + '</div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="ck-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line ck-line">Know what resets, and <span style="color:var(--main)">when.</span></h2></div>' +
      html +
      '<p class="sub ck-sub" style="position:absolute;left:80px;top:1320px;width:860px;margin:0">Drop in your booklet once. BenefitTrack reminds you by email.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.ck-cam'), line: q('.ck-line'), rows: [...kit.stage.querySelectorAll('.ck-row')], ticks: [...kit.stage.querySelectorAll('.ck-tick')], sub: q('.ck-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.6))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.rows.forEach((r, i) => {
      const a = eo(seg(t, 0.15 + i * 0.25, 0.55 + i * 0.25));
      r.style.opacity = a.toFixed(3);
      r.style.transform = 'translateX(' + lerp(40, 0, a).toFixed(1) + 'px)';
      const k = seg(t, 0.7 + i * 0.6, 1.0 + i * 0.6);
      this.ticks[i].style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      this.ticks[i].style.transform = 'scale(' + lerp(0.6, 1, eob(k, 1.2)).toFixed(3) + ')';
    });
    const s = eo(seg(t, 2.3, 2.75));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
