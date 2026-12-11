const { seg, eo, eio, lerp, TextFx } = kit;
// Payoff: the same year line, now filled. Between the two renewal pills, three glass chips glide in
// (blue, green, teal): what BenefitTrack keeps in front of each employee during the year.
kit.scene('year', {
  init(kit) {
    const pill = (top) => '<div class="glass t-blue chip" style="position:absolute;left:80px;top:' + top + 'px;border-radius:60px;padding:18px 32px;font-size:38px"><span style="width:20px;height:20px;border-radius:10px;background:var(--accent)"></span>Renewal</div>';
    const chips = [['t-blue', 'Coverage in plain language'], ['t-green', 'Limits and reset dates'], ['t-teal', 'A checkup, by email']];
    let body = '';
    chips.forEach((c, i) => {
      body += '<div class="yr-row" style="position:absolute;left:80px;top:' + (790 + i * 170) + 'px;display:flex;align-items:center;gap:34px">' +
        '<div style="flex:none;width:44px;height:44px;margin-left:24px;border-radius:22px;background:var(--tone)" class="' + c[0] + '"></div>' +
        '<div class="glass ' + c[0] + '" style="position:relative;width:720px;padding:28px 36px"><div class="card-title" style="font-size:44px">' + c[1] + '</div></div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="yr-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px"><h2 class="line yr-line">BenefitTrack shows up <span style="color:var(--main)">in between.</span></h2></div>' +
      pill(630) +
      '<div style="position:absolute;left:123px;top:720px;height:590px;border-left:5px solid color-mix(in srgb, var(--second) 30%, transparent)"></div>' +
      body + pill(1300) +
      '<p class="sub yr-sub" style="position:absolute;left:80px;top:1420px;width:860px;margin:0">Free for employees.</p></div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.yr-cam'), line: q('.yr-line'), rows: [...kit.stage.querySelectorAll('.yr-row')], sub: q('.yr-sub') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.025, eio(seg(t, 0, 3.6))) + ')';
    TextFx.fadeFromRight(this.line, t, -0.35);
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.45 + i * 0.5, 0.85 + i * 0.5);
      r.style.opacity = Math.min(1, eo(k) * 1.6).toFixed(3);
      r.style.transform = 'translateX(' + lerp(60, 0, eo(k)).toFixed(1) + 'px)';
    });
    const s = eo(seg(t, 2.2, 2.6));
    this.sub.style.opacity = s.toFixed(3);
    this.sub.style.transform = 'translateY(' + lerp(20, 0, s).toFixed(1) + 'px)';
  },
});
