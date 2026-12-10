const { seg, eo, eob, eio, lerp } = kit;
// Hook: the headline is on screen from frame 0 with one question note below it.
// At 0.4 s "again?" turns green and a second note lands; at 1.3 s a third note lands. Notes are tilted, like a pile.
kit.scene('hook', {
  init(kit) {
    const notes = [
      ['t-blue', 80, 960, -2.5, 'Is massage covered?'],
      ['t-green', 230, 1130, 2, 'What’s left this year?'],
      ['t-teal', 120, 1300, -1.5, 'When does it reset?'],
    ];
    let html = '';
    notes.forEach((n, i) => {
      html += '<div class="glass ' + n[0] + ' hk-n" data-r="' + n[3] + '" style="left:' + n[1] + 'px;top:' + n[2] + 'px;width:700px;padding:30px 40px;background:color-mix(in srgb, var(--ink) 82%, transparent);' + (i ? 'opacity:0' : 'transform:rotate(' + n[3] + 'deg)') + '">' +
        '<div class="card-sub" style="font-size:28px">Question</div><div class="card-title" style="font-size:50px;margin-top:4px">' + n[4] + '</div></div>';
    });
    kit.stage.append(kit.h(W.ground('<div class="hk-cam" style="position:absolute;inset:0">' +
      '<div class="words" style="left:80px;top:290px;width:860px;gap:26px"><p class="eyebrow">FOR HR TEAMS</p>' +
      '<h1 class="hook">The same benefits question, <span class="hk-hl">again?</span></h1></div>' + html + '</div>')));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.hk-cam'), hl: q('.hk-hl'), notes: [...kit.stage.querySelectorAll('.hk-n')] });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 2.8))) + ')';
    this.hl.style.color = t >= 0.4 ? '#48BE5C' : '#FAFAF7';
    [null, 0.4, 1.3].forEach((start, i) => {
      if (start === null) return;
      const n = this.notes[i], r = +n.dataset.r, p = seg(t, start, start + 0.35);
      n.style.opacity = Math.min(1, eo(p) * 1.6).toFixed(3);
      n.style.transform = 'translateY(' + lerp(50, 0, eob(p, 1.2)).toFixed(1) + 'px) rotate(' + r + 'deg)';
    });
  },
});
