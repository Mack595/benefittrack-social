const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: the same plan in plain language. Three example cards, each a category with what you can see about it.
kit.scene('plain', {
  init(kit) {
    const tones = ['t-blue', 't-green', 't-teal'];
    const rows = [['Counselling', 'What’s covered'], ['Physio', 'Your limit'], ['Massage therapy', 'When it resets']];
    const check = '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#48BE5C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 12.5l5 5L20 6.5"/></svg>';
    const row = (i) => '<div class="glass ' + tones[i] + ' pl-row" style="left:80px;top:' + (760 + i * 200) + 'px;width:860px;height:170px;padding:0 40px;display:flex;align-items:center;justify-content:space-between;background:color-mix(in srgb, var(--ink) 84%, transparent)">' +
      '<div style="display:flex;flex-direction:column;gap:6px"><div class="card-title" style="font-size:46px">' + rows[i][0] + '</div><div class="card-sub" style="font-size:34px">' + rows[i][1] + '</div></div>' + check + '</div>';
    kit.stage.append(kit.h(W.ground('<div class="pl-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line pl-line">Now in <span style="color:var(--main)">plain</span> language.</h2></div>' +
      '<div class="card-sub pl-ex" style="position:absolute;left:84px;top:700px;font-size:30px;color:#9FB6DC">Example</div>' +
      row(0) + row(1) + row(2) +
      '<p class="sub pl-sub" style="position:absolute;left:80px;top:1360px;width:860px;margin:0">Drop in your booklet. See what’s covered, limits and reset dates.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.pl-cam'), line: q('.pl-line'), rows: [...kit.stage.querySelectorAll('.pl-row')], sub: q('.pl-sub'), ex: q('.pl-ex') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.4))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.35 + i * 0.5, 0.8 + i * 0.5);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(60, 0, eob(k, 1.2)).toFixed(1) + 'px)';
    });
    this.ex.style.opacity = eo(seg(t, 0.3, 0.7)).toFixed(3);
    const s = eo(seg(t, 1.9, 2.35));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
