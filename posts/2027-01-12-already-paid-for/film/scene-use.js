const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: the dense booklet fades back and two plain example balance cards (illustrative mock-up values)
// glide in, then a green pill: reminders by email, on the schedule you choose.
kit.scene('use', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="us-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line us-line"><span style="color:var(--main)">Use</span> them before they reset.</h2><p class="sub us-sub">See what’s covered, the limits and the reset dates, in plain language.</p></div>' +
      '<div class="us-bk" style="position:absolute;left:620px;top:800px;transform-origin:top left">' + W.booklet(kit, '') + '</div>' +
      W.balance('us-b1', 't-blue', 'Massage therapy (example)', '$500 left', 'Resets Dec 31') +
      W.balance('us-b2', 't-teal', 'Vision (example)', '$200 left', 'Resets Jun 30') +
      '<div class="us-pill" style="position:absolute;left:80px;top:1360px;padding:20px 34px;border-radius:50px;border:3px solid var(--main);background:color-mix(in srgb, var(--main) 16%, transparent);font-family:Geist-SemiBold;font-size:38px;display:inline-flex;gap:14px;align-items:center"><span style="color:var(--main);font-family:Geist-Black">✓</span>Reminders by email, on your schedule</div>' +
      '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.us-cam'), line: q('.us-line'), sub: q('.us-sub'), bk: q('.us-bk'), b: [q('.us-b1'), q('.us-b2')], pill: q('.us-pill') });
    this.b[0].style.left = '80px'; this.b[0].style.top = '800px';
    this.b[1].style.left = '80px'; this.b[1].style.top = '1060px';
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.4))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    const k = eo(seg(t, 0.6, 1.2));
    this.bk.style.opacity = lerp(0.9, 0.25, k).toFixed(3);
    this.bk.style.transform = 'scale(' + lerp(0.6, 0.48, k).toFixed(3) + ') rotate(' + lerp(4, 8, k).toFixed(2) + 'deg)';
    this.b.forEach((el, i) => {
      const p = seg(t, 0.9 + i * 0.5, 1.4 + i * 0.5);
      el.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
      el.style.transform = 'translateX(' + lerp(-80, 0, eob(p, 1.1)).toFixed(1) + 'px)';
    });
    const p = eo(seg(t, 2.2, 2.6));
    this.pill.style.opacity = p; this.pill.style.transform = 'translateY(' + lerp(24, 0, p).toFixed(1) + 'px)';
  },
});
