// draw.js — 28 November 2026 news image, 1024x1024, deterministic (static geometry + text only).
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const PAPER = '#f7f3ea', CARD = '#fffdf8', INK = '#1c1c1c', MUTED = '#6b6455';
const RED = '#c0392b', BLUE = '#1f4e79', GOLD = '#d9a441', GREEN = '#2e7d4f';
const LINE = '#d8d0bd', SKY = '#dbe9f2';
const F = (w, s) => w + ' ' + s + "px 'DejaVu Sans', sans-serif";
function rr(x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function card(x, y, w, h) {
  rr(x, y, w, h, 10); ctx.fillStyle = CARD; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = LINE; ctx.stroke();
}
function txt(s, x, y, size, weight, color, align) {
  ctx.fillStyle = color; ctx.font = F(weight, size);
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y);
}
function wrap(s, x, y, maxW, size, lh, weight, color, maxLines) {
  ctx.font = F(weight, size); ctx.fillStyle = color; ctx.textAlign = 'left';
  const words = s.split(' '); let line = '', n = 0;
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && line) {
      ctx.fillText(line, x, y + n * lh); line = w; n++;
      if (n >= maxLines) return;
    } else line = t;
  }
  if (line && n < maxLines) ctx.fillText(line, x, y + n * lh);
}
function ellipse(cx, cy, rx, ry, color) {
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color; ctx.fill();
}
function seg(x1, y1, x2, y2, color, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
}
ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 1024);
txt('28 NOVEMBER 2026', 512, 72, 64, 'bold', INK, 'center');
txt('T H E   W O R L D   I N   O N E   D A Y', 512, 106, 22, 'bold', RED, 'center');
ctx.fillStyle = RED; ctx.fillRect(24, 118, 976, 3);
card(24, 132, 976, 332);
ctx.fillStyle = SKY; ctx.fillRect(26, 134, 376, 328);
ctx.fillStyle = BLUE;
const skyline = [[26, 400, 60, 62], [92, 380, 48, 82], [146, 410, 66, 52], [218, 388, 52, 74], [276, 404, 58, 58], [340, 392, 60, 70]];
for (const [x, y, w, h] of skyline) ctx.fillRect(x, y, w, h);
function balloon(cx, cy, rx, ry, color) {
  ellipse(cx, cy, rx, ry, color);
  seg(cx, cy + ry, cx - 14, cy + ry + 62, INK, 2);
  seg(cx, cy + ry, cx + 14, cy + ry + 62, INK, 2);
}
balloon(110, 210, 46, 56, RED);
balloon(215, 180, 40, 50, GOLD);
balloon(310, 225, 44, 54, BLUE);
ellipse(90, 300, 34, 14, '#ffffff');
ellipse(300, 320, 40, 15, '#ffffff');
txt('NEW YORK · CULTURE', 428, 178, 22, 'bold', RED);
wrap('THE PARADE, TWO DAYS LATE', 428, 224, 524, 40, 46, 'bold', INK, 2);
wrap('Two days after storms forced a postponement, the 100th Macy\u2019s parade marches at last \u2014 100 balloons, 1,000 clowns.', 428, 330, 524, 22, 29, 'normal', INK, 3);
function panel(x, y, kicker, kcolor, title, desc, draw) {
  card(x, y, 476, 216);
  ctx.save(); rr(x + 2, y + 2, 148, 212, 8); ctx.clip();
  ctx.fillStyle = PAPER; ctx.fillRect(x + 2, y + 2, 148, 212);
  draw(x + 2, y + 2, 148, 212); ctx.restore();
  const tx = x + 168, tw = 476 - 168 - 16;
  txt(kicker, tx, y + 34, 18, 'bold', kcolor);
  wrap(title, tx, y + 66, tw, 25, 29, 'bold', INK, 2);
  wrap(desc, tx, y + 138, tw, 18, 23, 'normal', INK, 3);
}
panel(24, 480, 'ISRAEL · POLITICS', BLUE, 'NETANYAHU OFFERS TO STEP ASIDE',
  'Israel\u2019s PM offers a unity government led first by rival Gadi Eisenkot.',
  (x, y) => {
    ctx.fillStyle = BLUE;
    ctx.fillRect(x + 24, y + 150, 100, 12); ctx.fillRect(x + 30, y + 138, 88, 12);
    for (let i = 0; i < 4; i++) ctx.fillRect(x + 30 + i * 24, y + 78, 12, 60);
    ctx.fillRect(x + 24, y + 66, 100, 12);
    ctx.beginPath(); ctx.moveTo(x + 18, y + 66); ctx.lineTo(x + 74, y + 30); ctx.lineTo(x + 130, y + 66); ctx.closePath(); ctx.fill();
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(x + 74, y + 52, 7, 0, Math.PI * 2); ctx.fill();
  });
panel(524, 480, 'TAIWAN · POLITICS', BLUE, 'TAIWAN VOTES UNDER PRESSURE',
  'Local elections and a nuclear-power vote, held under Chinese pressure.',
  (x, y) => {
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x + 112, y + 42, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = BLUE; ctx.fillRect(x + 26, y + 96, 96, 74);
    ctx.fillStyle = CARD; ctx.fillRect(x + 26, y + 88, 96, 10);
    ctx.fillStyle = INK; ctx.fillRect(x + 62, y + 88, 24, 4);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 48, y + 52, 52, 40);
    ctx.strokeStyle = GREEN; ctx.lineWidth = 5; ctx.beginPath();
    ctx.moveTo(x + 56, y + 72); ctx.lineTo(x + 68, y + 84); ctx.lineTo(x + 92, y + 60); ctx.stroke();
  });
panel(24, 712, 'UNITED STATES · ECONOMY', RED, 'BLACK FRIDAY: $13.1 BILLION',
  'US online spending jumps 11% to a new record, Adobe data shows.',
  (x, y) => {
    ctx.strokeStyle = GREEN; ctx.lineWidth = 5; ctx.beginPath();
    ctx.moveTo(x + 18, y + 108); ctx.lineTo(x + 52, y + 88); ctx.lineTo(x + 78, y + 98); ctx.lineTo(x + 122, y + 64); ctx.stroke();
    ctx.fillStyle = GREEN; ctx.beginPath();
    ctx.moveTo(x + 122, y + 64); ctx.lineTo(x + 104, y + 68); ctx.lineTo(x + 118, y + 82); ctx.closePath(); ctx.fill();
    ctx.fillStyle = RED;
    ctx.beginPath(); ctx.moveTo(x + 30, y + 120); ctx.lineTo(x + 118, y + 120); ctx.lineTo(x + 110, y + 178); ctx.lineTo(x + 38, y + 178); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + 74, y + 120, 16, Math.PI, 0); ctx.stroke();
  });
panel(524, 712, 'GAZA · HUMANITARIAN', RED, 'MSF STAFF KILLED IN CLINIC STRIKE',
  'Doctors Without Borders says two staff died in a strike on its Gaza clinic.',
  (x, y) => {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x + 74, y + 96, 52, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = RED; ctx.fillRect(x + 62, y + 66, 24, 60); ctx.fillRect(x + 44, y + 84, 60, 24);
    ctx.fillStyle = BLUE; ctx.fillRect(x + 24, y + 164, 100, 10); ctx.fillRect(x + 34, y + 150, 80, 14);
  });
ctx.fillStyle = RED; ctx.fillRect(24, 944, 976, 2);
txt('ALSO TODAY \u2014 Magnitude 5.0 quake rattles Los Angeles \u00b7 Brentford thrash Manchester United 4\u20130', 24, 972, 17, 'bold', INK);
txt('Sources: wire reports', 24, 996, 14, 'normal', MUTED);
