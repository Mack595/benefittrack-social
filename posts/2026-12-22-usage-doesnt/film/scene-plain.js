const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: three chips stack in (blue, green, teal): what's covered, the limits, when it resets. Then the email line.
kit.scene('plain', {
  init(kit) {
    const tones = ['t-blue', 't-green', 't-teal'];
    const chips = [['What’s covered', 'In plain language'], ['Your limits', 'Straight from your booklet'], ['When it resets', 'Category by category']];
    const check = '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0F1729" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const chip = (i) => '<div class="glass ' + tones[i] + ' pl-chip" style="left:80px;top:' + (620 + i * 200) + 'px;width:860px;height:170px;padding:0 36px;display:flex;align-items:center;gap:30px;background:color-mix(in srgb, var(--ink) 84%, transparent)">' +
      '<div style="flex:none;width:88px;height:88px;border-radius:44px;background:var(--tone);display:flex;align-items:center;justify-content:center">' + check + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:4px"><div class="card-title" style="font-size:46px">' + chips[i][0] + '</div><div class="card-sub" style="font-size:32px">' + chips[i][1] + '</div></div></div>';
    kit.stage.append(kit.h(W.ground('<div class="pl-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line pl-line">Know what <span style="color:var(--main)">you</span> have.</h2></div>' +
      chip(0) + chip(1) + chip(2) +
      '<p class="sub pl-sub" style="position:absolute;left:80px;top:1250px;width:860px;margin:0">Then a checkup by email, at the frequency you choose, with the next step toward care.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.pl-cam'), line: q('.pl-line'), chips: [...kit.stage.querySelectorAll('.pl-chip')], sub: q('.pl-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.4))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.chips.forEach((c, i) => {
      const k = seg(t, 0.35 + i * 0.5, 0.8 + i * 0.5);
      c.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      c.style.transform = 'translateX(' + lerp(60, 0, eob(k, 1.2)).toFixed(1) + 'px)';
    });
    const s = eo(seg(t, 1.9, 2.35));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
