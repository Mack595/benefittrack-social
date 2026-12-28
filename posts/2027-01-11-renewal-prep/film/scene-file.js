const { seg, eo, eob, eio, lerp, TextFx } = kit;
// Payoff: the renewal file gets one more divider, in green: benefits made easy to understand and use.
// The old tabs dim; the green one rises with three chips (plain language, reset dates, email reminders).
const tab = (cls, tone, label, top, h, inner) =>
  '<div class="' + cls + '" style="position:absolute;left:80px;top:' + top + 'px;width:860px">' +
  '<div class="glass ' + tone + '" style="position:relative;width:' + (label.length > 10 ? 520 : 300) + 'px;height:74px;border-radius:24px 24px 0 0;border-bottom:none;padding:16px 30px;box-shadow:none"><div class="eyebrow" style="font-size:28px;letter-spacing:4px;color:var(--second)">' + label + '</div></div>' +
  '<div class="glass ' + tone + '" style="position:relative;width:860px;height:' + h + 'px;border-radius:0 30px 30px 30px;margin-top:-3px;padding:34px 40px">' + (inner || '') + '</div></div>';
const chip = (cls, txt) => '<div class="' + cls + '" style="display:inline-flex;align-items:center;gap:14px;padding:16px 28px;border-radius:50px;border:3px solid var(--main);background:color-mix(in srgb, var(--main) 16%, transparent);font-family:Geist-SemiBold;font-size:38px;margin:0 14px 16px 0"><span style="color:var(--main);font-family:Geist-Black">✓</span>' + txt + '</div>';
kit.scene('file', {
  init(kit) {
    const inner = '<div class="card-title" style="font-size:52px;font-family:Geist-Black;letter-spacing:-1px">Benefits you can understand and use</div>' +
      '<div style="margin-top:30px">' + chip('fl-c fl-c1', 'Plain language') + chip('fl-c fl-c2', 'Reset dates') + chip('fl-c fl-c3', 'Email reminders') + '</div>';
    kit.stage.append(kit.h(W.ground('<div class="fl-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px"><h2 class="line fl-line">Add one more <span style="color:var(--main)">tab.</span></h2><p class="sub fl-sub">Make benefits easier to understand and use.</p></div>' +
      tab('fl-t1', 't-blue', 'RATES', 700, 120) + tab('fl-t2', 't-teal', 'QUOTES', 790, 120) +
      tab('fl-t3', 't-green', 'YOUR PLAN, CLEAR', 880, 500, inner) + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.fl-cam'), line: q('.fl-line'), sub: q('.fl-sub'), old: [q('.fl-t1'), q('.fl-t2')], g: q('.fl-t3'), chips: [...kit.stage.querySelectorAll('.fl-c')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.8))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    const s = eo(seg(t, 0.2, 0.6));
    this.sub.style.opacity = s; this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
    const d = eo(seg(t, 0, 0.5));
    this.old.forEach((el) => { el.style.opacity = lerp(1, 0.45, eo(seg(t, 0.5, 1.0))).toFixed(3); el.style.transform = 'translateY(' + lerp(40, 0, d).toFixed(1) + 'px)'; });
    const g = seg(t, 0.5, 1.0);
    this.g.style.opacity = Math.min(1, eo(g) * 1.6).toFixed(3);
    this.g.style.transform = 'translateY(' + lerp(140, 0, eob(g, 1.1)).toFixed(1) + 'px)';
    this.chips.forEach((el, i) => {
      const k = eo(seg(t, 1.3 + i * 0.5, 1.7 + i * 0.5));
      el.style.opacity = Math.min(1, k * 1.6).toFixed(3);
      el.style.transform = 'translateY(' + lerp(24, 0, k).toFixed(1) + 'px)';
    });
  },
});
