const { seg, eo, eob, eio, lerp } = kit;
// Hook: the statement is on screen from frame 0. At 0.4 s "more" turns green and an underline grows;
// at 1.3 s an inbox notification card slides in: "Your health benefit checkup is here".
kit.scene('hook', {
  init(kit) {
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:300px;width:860px;gap:26px"><p class="eyebrow">FOR BROKERS</p>' +
      '<h1 class="hook">Bring <span class="hk-hl" style="position:relative">more<span class="hk-ul" style="position:absolute;left:0;bottom:-14px;height:10px;width:100%;border-radius:5px;background:var(--main);transform-origin:left;transform:scaleX(0)"></span></span> than a quote to renewal.</h1></div>' +
      '<div class="glass t-teal hk-note" style="left:80px;top:1130px;width:820px;padding:30px 36px;opacity:0;display:flex;align-items:center;gap:28px">' +
      '<img src="' + kit.assets.url('shield.png') + '" alt="" style="flex:none;width:84px;height:96px;object-fit:contain">' +
      '<div><div class="eyebrow" style="font-size:26px;letter-spacing:4px">INBOX · BENEFITTRACK</div><div class="card-title" style="margin-top:6px">Your health benefit checkup is here</div></div></div></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), ul: q('.hk-ul'), note: q('.hk-note') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.6))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    this.ul.style.transform = 'scaleX(' + eo(seg(t, 0.4, 0.9)).toFixed(3) + ')';
    const p = seg(t, 1.3, 1.7);
    this.note.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
    this.note.style.transform = 'translateX(' + lerp(80, 0, eob(p, 1.15)).toFixed(1) + 'px)';
  },
});
