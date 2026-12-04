const { seg, eo, eob, eio, lerp } = kit;
// Hook: the statement and one example year-end reminder card are on screen from frame 0.
// At 0.4 s "isn't enough." turns green; at 1.3 s the card dims and a pill snaps in: categories reset on different schedules.
kit.scene('hook', {
  init(kit) {
    const mail = '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FAFAF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>';
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">YEAR-END REMINDER</p>' +
      '<h1 class="hook" style="font-size:132px">One reminder a year <span class="hk-hl">isn’t enough.</span></h1></div>' +
      '<div class="glass t-blue hk-card" style="left:80px;top:930px;width:860px;height:230px;padding:0 44px;display:flex;align-items:center;gap:34px;background:color-mix(in srgb, var(--ink) 84%, transparent)">' + mail +
      '<div style="display:flex;flex-direction:column;gap:8px"><div class="card-title" style="font-size:48px">Reminder: Dec 31</div><div class="card-sub" style="font-size:34px">Example: one email, once a year</div></div></div>' +
      '<div class="glass t-green hk-pill" style="left:80px;top:1230px;width:860px;padding:30px 40px;font-family:Geist-SemiBold;font-size:44px;line-height:1.2;opacity:0">Categories reset on different schedules.</div>' +
      '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), card: q('.hk-card'), pill: q('.hk-pill') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    const d = eo(seg(t, 1.2, 1.5));
    this.card.style.opacity = lerp(1, 0.45, d).toFixed(3);
    const p = seg(t, 1.3, 1.65);
    this.pill.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.pill.style.transform = 'translateY(' + lerp(40, 0, eob(p, 1.2)).toFixed(1) + 'px)';
  },
});
