const { seg, eo, eio, lerp } = kit;
// Hook: the statement and a dense example booklet are on screen from frame 0. At 0.4 s "Somewhere." turns green;
// from 1.3 s a green highlighter sweeps one line of the fine print and it reads "Counselling".
kit.scene('hook', {
  init(kit) {
    const r = kit.rng(11); let lines = '';
    for (let i = 0; i < 22; i++) {
      if (i === 12) {
        lines += '<div style="position:relative;height:64px;margin-top:16px;display:flex;align-items:center"><div class="hk-mark" style="position:absolute;left:-14px;top:0;width:560px;height:64px;border-radius:12px;background:color-mix(in srgb, var(--main) 55%, transparent);transform-origin:left center;transform:scaleX(0)"></div>' +
          '<div class="hk-fine" style="position:absolute;left:0;width:520px;height:9px;border-radius:5px;background:color-mix(in srgb, var(--second) 26%, transparent)"></div>' +
          '<div class="hk-word" style="position:relative;font-family:Geist-Black;font-size:50px;letter-spacing:-1px;opacity:0">Counselling</div></div>';
        continue;
      }
      const w = 300 + r() * 380;
      lines += '<div style="height:9px;width:' + w.toFixed(0) + 'px;border-radius:5px;margin-top:' + (r() < 0.15 ? 26 : 14) + 'px;background:color-mix(in srgb, var(--second) 24%, transparent)"></div>';
    }
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">YOUR BENEFITS BOOKLET</p>' +
      '<h1 class="hook" style="font-size:132px">It’s in there. <span class="hk-hl">Somewhere.</span></h1></div>' +
      '<div class="glass t-blue" style="left:80px;top:760px;width:860px;height:720px;padding:44px 52px;overflow:hidden;background:color-mix(in srgb, var(--ink) 80%, transparent)">' +
      '<div class="card-title" style="font-size:44px;font-family:Geist-Black">Group plan booklet</div><div class="card-sub" style="margin-top:6px;font-size:30px">Example: terms, limits and exclusions</div>' + lines + '</div>' +
      '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), mark: q('.hk-mark'), fine: q('.hk-fine'), word: q('.hk-word') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    const m = eo(seg(t, 1.3, 1.7));
    this.mark.style.transform = 'scaleX(' + m.toFixed(3) + ')';
    const w = eo(seg(t, 1.45, 1.8));
    this.fine.style.opacity = (1 - w).toFixed(3);
    this.word.style.opacity = w.toFixed(3);
    this.word.style.transform = 'translateX(' + lerp(24, 0, w).toFixed(1) + 'px)';
  },
});
