const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: a checkup on the schedule you choose. A 12-month strip; example checkup emails land through the year.
kit.scene('year', {
  init(kit) {
    const months = ['J','F','M','A','M','J','J','A','S','O','N','D'];
    const picks = [2, 5, 8, 11];
    const tones = ['var(--accent)', 'var(--main)', 'var(--teal)', 'var(--accent)'];
    let cells = '';
    months.forEach((m, i) => {
      const k = picks.indexOf(i);
      cells += '<div style="position:relative;width:62px;display:flex;flex-direction:column;align-items:center;gap:18px">' +
        (k >= 0 ? '<div class="yr-pip" style="width:58px;height:58px;border-radius:29px;background:' + tones[k] + ';box-shadow:0 0 40px color-mix(in srgb, ' + tones[k] + ' 50%, transparent);display:flex;align-items:center;justify-content:center;opacity:0"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0F1729" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg></div>' : '<div style="width:58px;height:58px"></div>') +
        '<div style="width:14px;height:14px;border-radius:7px;background:color-mix(in srgb, var(--second) 40%, transparent)"></div>' +
        '<div style="font-family:Geist-Bold;font-size:34px;color:#9FB6DC">' + m + '</div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="yr-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line yr-line">A checkup on the schedule <span style="color:var(--main)">you</span> choose.</h2></div>' +
      '<div class="glass t-teal yr-strip" style="left:80px;top:820px;width:860px;height:300px;padding:0 24px;display:flex;align-items:center;justify-content:space-between;background:color-mix(in srgb, var(--ink) 84%, transparent)">' + cells + '</div>' +
      '<div class="card-sub yr-ex" style="position:absolute;left:84px;top:1140px;font-size:30px;color:#9FB6DC">Example schedule</div>' +
      '<p class="sub yr-sub" style="position:absolute;left:80px;top:1230px;width:860px;margin:0">By email: what’s left, when it resets and the next step toward care.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.yr-cam'), line: q('.yr-line'), strip: q('.yr-strip'), pips: [...kit.stage.querySelectorAll('.yr-pip')], ex: q('.yr-ex'), sub: q('.yr-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.6))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s0 = eo(seg(t, 0.1, 0.5));
    this.strip.style.opacity = s0.toFixed(3);
    this.strip.style.transform = 'translateY(' + lerp(30, 0, s0).toFixed(1) + 'px)';
    this.ex.style.opacity = s0.toFixed(3);
    this.pips.forEach((p, i) => {
      const k = seg(t, 0.6 + i * 0.6, 0.95 + i * 0.6);
      p.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      p.style.transform = 'translateY(' + lerp(-30, 0, eob(k, 1.2)).toFixed(1) + 'px)';
    });
    const s = eo(seg(t, 1.6, 2.05));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
