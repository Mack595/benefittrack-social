const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: the open reminder email (an illustrative example screen). Subject, one coverage row,
// the reset line, then the green next-step button, each settling in turn.
kit.scene('email', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="em-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line em-line">A useful <span style="color:var(--main)">reminder.</span></h2><p class="sub em-sub">By email, at the frequency you choose.</p></div>' +
      '<div class="glass t-blue em-card" style="left:80px;top:700px;width:860px;height:760px;padding:44px 48px">' +
      '<div class="eyebrow" style="font-size:26px;letter-spacing:4px">EXAMPLE EMAIL</div>' +
      '<div class="card-title" style="font-size:50px;font-family:Geist-Black;letter-spacing:-1px;margin-top:12px">Your health benefit checkup is here</div>' +
      '<div style="height:3px;background:color-mix(in srgb, var(--second) 18%, transparent);margin:28px 0"></div>' +
      '<div class="em-row" style="display:flex;justify-content:space-between;align-items:baseline"><div class="card-title">Massage therapy</div><div class="amt" style="color:var(--main)">$500 left</div></div>' +
      '<div class="card-sub em-reset" style="margin-top:14px">Resets on your plan’s date</div>' +
      '<div class="em-btn" style="margin-top:56px;display:inline-block;padding:26px 44px;border-radius:60px;background:var(--main);color:#0F1729;font-family:Geist-Bold;font-size:42px">Next step: book a visit</div>' +
      '</div></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.em-cam'), line: q('.em-line'), sub: q('.em-sub'), card: q('.em-card'), parts: [q('.em-row'), q('.em-reset'), q('.em-btn')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    const c = eo(seg(t, 0.4, 0.9));
    this.card.style.opacity = Math.min(1, c * 1.6).toFixed(3);
    this.card.style.transform = 'translateY(' + lerp(60, 0, c).toFixed(1) + 'px)';
    this.parts.forEach((el, i) => {
      const k = eo(seg(t, 1.2 + i * 0.6, 1.6 + i * 0.6));
      el.style.opacity = Math.min(1, k * 1.6).toFixed(3);
      el.style.transform = 'translateY(' + lerp(24, 0, k).toFixed(1) + 'px)';
    });
  },
});
