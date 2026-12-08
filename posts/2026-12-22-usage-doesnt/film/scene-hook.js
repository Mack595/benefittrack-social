const { seg, eo, eob, eio, lerp } = kit;
// Hook: the statement and two identical example rate tables are on screen from frame 0.
// At 0.4 s "Usage doesn't." turns green; at 1.3 s the tables dim and a pill lands: easier to use when easy to understand.
kit.scene('hook', {
  init(kit) {
    const r = kit.rng(11);
    const rows = [];
    for (let i = 0; i < 5; i++) rows.push([150 + r() * 90, 70 + r() * 40]);
    const table = (x, name) => {
      let body = '';
      rows.forEach((w) => {
        body += '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px">' +
          '<div style="height:14px;width:' + w[0].toFixed(0) + 'px;border-radius:7px;background:color-mix(in srgb, var(--second) 30%, transparent)"></div>' +
          '<div style="height:14px;width:' + w[1].toFixed(0) + 'px;border-radius:7px;background:color-mix(in srgb, var(--second) 55%, transparent)"></div></div>';
      });
      return '<div class="glass t-blue hk-tab" style="left:' + x + 'px;top:900px;width:410px;height:420px;padding:34px 36px;background:color-mix(in srgb, var(--ink) 84%, transparent)">' +
        '<div class="card-title" style="font-size:40px">' + name + '</div><div class="card-sub" style="font-size:28px;margin-top:4px">Rate table (example)</div>' + body + '</div>';
    };
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">ON PAPER</p>' +
      '<h1 class="hook" style="font-size:128px">Rate tables look alike. <span class="hk-hl">Usage doesn’t.</span></h1></div>' +
      table(80, 'Plan A') + table(530, 'Plan B') +
      '<div class="glass t-green hk-pill" style="left:80px;top:1360px;width:860px;padding:26px 40px;font-family:Geist-SemiBold;font-size:40px;line-height:1.2;opacity:0">Benefits are easier to use when they’re easy to understand.</div>' +
      '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), tabs: [...kit.stage.querySelectorAll('.hk-tab')], pill: q('.hk-pill') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    const d = eo(seg(t, 1.2, 1.5));
    this.tabs.forEach((c) => { c.style.opacity = lerp(1, 0.45, d).toFixed(3); });
    const p = seg(t, 1.3, 1.65);
    this.pill.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.pill.style.transform = 'translateY(' + lerp(40, 0, eob(p, 1.2)).toFixed(1) + 'px)';
  },
});
