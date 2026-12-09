const { seg, eo, eob, eio, lerp } = kit;
// Hook: the question is on screen from frame 0, with a question bubble below it.
// At 0.4 s "just check." turns green; at 1.3 s an answer chip lands under the bubble: Physiotherapy, covered.
kit.scene('hook', {
  init(kit) {
    const check = '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#0F1729" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">YOUR PLAN, IN PLAIN LANGUAGE</p>' +
      '<h1 class="hook">Is physio covered? You can <span class="hk-hl">just check.</span></h1></div>' +
      '<div class="glass t-blue hk-q" style="left:80px;top:990px;width:620px;padding:30px 40px;border-radius:30px 30px 30px 8px;background:color-mix(in srgb, var(--ink) 84%, transparent)">' +
      '<div class="card-sub" style="font-size:28px">Question</div><div class="card-title" style="font-size:46px;margin-top:6px">Is physio covered?</div></div>' +
      '<div class="glass t-green hk-a" style="left:260px;top:1210px;width:680px;padding:28px 36px;display:flex;align-items:center;gap:28px;border-radius:30px 30px 8px 30px;opacity:0;background:color-mix(in srgb, var(--ink) 80%, transparent)">' +
      '<div style="flex:none;width:80px;height:80px;border-radius:40px;background:var(--main);display:flex;align-items:center;justify-content:center">' + check + '</div>' +
      '<div><div class="card-title" style="font-size:46px">Physiotherapy</div><div class="card-sub">Covered. Limit and reset date inside.</div></div></div>' +
      '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), qb: q('.hk-q'), ab: q('.hk-a') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.qb.style.opacity = lerp(1, 0.6, eo(seg(t, 1.2, 1.5))).toFixed(3);
    const p = seg(t, 1.3, 1.65);
    this.ab.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.ab.style.transform = 'translateY(' + lerp(40, 0, eob(p, 1.2)).toFixed(1) + 'px)';
  },
});
