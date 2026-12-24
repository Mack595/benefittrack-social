const { seg, eo, eob, eio, lerp } = kit;
// Hook: the line is on screen from frame 0. At 0.4 s "3 steps." turns green and an underline grows;
// at 1.3 s a huge outlined green "3" snaps in below.
kit.scene('hook', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">HOW IT WORKS</p>' +
      '<h1 class="hook">Your benefits, in <span class="hk-hl" style="position:relative">3 steps.<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span></h1></div>' +
      '<div class="hk-glow" style="position:absolute;left:120px;top:820px;width:640px;height:640px;border-radius:50%;opacity:0;background:radial-gradient(closest-side, color-mix(in srgb, var(--main) 35%, transparent), transparent)"></div>' +
      '<div class="hk-big" style="position:absolute;left:250px;top:760px;font-family:Geist-Black;font-size:640px;line-height:1;letter-spacing:-20px;color:color-mix(in srgb, var(--main) 22%, transparent);-webkit-text-stroke:8px var(--main);opacity:0">3</div></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), big: q('.hk-big'), glow: q('.hk-glow') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    const p = seg(t, 1.3, 1.75);
    this.big.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.big.style.transform = 'translateY(' + lerp(60, 0, eob(p, 1.2)).toFixed(1) + 'px) scale(' + lerp(0.9, 1, eo(p)).toFixed(3) + ')';
    this.glow.style.opacity = (0.9 * eo(p)).toFixed(3);
  },
});
