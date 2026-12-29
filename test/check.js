/* node test/check.js：检查题库、抽题、结果和关系 */
const BANK = require('../js/bank.js'), { AXES, QUOTA, LENGTH, deal, TYPES, HIDDEN, score, mate, rival, BY, letters, relation, RELATION } = require('../js/quiz.js');
const bad = [], codes = Object.keys(TYPES), only = { kc: /图书馆|食堂|静音间|返校/, sp: /iStudy|后门|206|六楼|奥翔楼|空闲课|选课|大学名单/ };
/* 题库 */
const texts = BANK.flatMap((q) => q.o.map((o) => o.t));
if (new Set(texts).size < texts.length - 1) bad.push('选项文字重复：' + texts.filter((t, i) => texts.indexOf(t) !== i));
BANK.forEach((q) => { const all = q.q + q.o.map((o) => o.t).join('');
  if (!(q.axis in QUOTA)) bad.push(`轴写错了：${q.q}`); if (q.o.length !== 4 || q.o.some((o) => !o.t)) bad.push(`不是四个选项：${q.q}`);
  q.o.forEach((o) => { if (o.t.length > 30) bad.push(`太长：${o.t}`); });
  if (q.at !== 'sp' && only.sp.test(all)) bad.push(`石牌才有的东西，没标校区：${q.q}`); if (q.at === 'sp' && /静音间|食堂早餐/.test(all)) bad.push(`知识城的东西标成了石牌：${q.q}`);
  if (q.at !== 'kc' && /宿舍|室友|床帘|熄灯|宿管|返校|叠被/.test(all)) bad.push(`石牌很多人走读，不能写宿舍：${q.q}`);
  if (q.at === '' && /图书馆|食堂/.test(all)) bad.push(`知识城才有的东西，没标校区：${q.q}`); if (/早读|电梯|军训/.test(all)) bad.push(`HFI 没有：${q.q}`); });
const count = (at) => Object.keys(QUOTA).map((a) => BANK.filter((q) => q.axis === a && (!at || !q.at || q.at === at)).length);
console.log(`题库 ${BANK.length} 题；知识城可用 ${count('kc').reduce((a, b) => a + b)}，石牌可用 ${count('sp').reduce((a, b) => a + b)}`);
/* 抽题：数量、校区、不重复 */
const per = AXES.map(() => 0); for (const [a, n] of Object.entries(QUOTA)) AXES.forEach((x, i) => { if (a.includes(x[0])) per[i] += n; });
per.forEach((n, i) => { if (n % 2 === 0) bad.push(`${AXES[i].join('/')} 出现 ${n} 次，会打平`); });
const again = {};
for (const at of ['kc', 'sp', '']) { let same = 0, same2 = 0; const used = new Set(), R = 4000;
  for (let p = 0; p < R; p++) { let rec = [], prev = [];
    for (let k = 0; k < 3; k++) { const qs = deal(at, rec);
      if (qs.length !== LENGTH || new Set(qs).size !== LENGTH) bad.push('抽题数量不对'); for (const [a, n] of Object.entries(QUOTA)) if (qs.filter((i) => BANK[i].axis === a).length !== n) bad.push('抽题比例不对');
      if (at && qs.some((i) => BANK[i].at && BANK[i].at !== at)) bad.push('抽到了别的校区'); if (new Set(qs.map((i) => BANK[i].at).filter(Boolean)).size > 1) bad.push('两个校区混在一起');
      if (k === 1) same += qs.filter((i) => prev.includes(i)).length; if (k === 2) same2 += qs.filter((i) => rec.includes(i)).length; qs.forEach((i) => used.add(i)); prev = qs; rec = [...rec, ...qs].slice(-LENGTH * 3); } }
  again[at || '毕业'] = `第二次重复 ${(same / R).toFixed(1)} 题，第三次重复 ${(same2 / R).toFixed(1)} 题`; if (used.size !== count(at).reduce((a, b) => a + b)) bad.push(`${at} 有抽不到的题：${BANK.filter((q, i) => (!at || !q.at || q.at === at) && !used.has(i)).map((q) => q.q)}`); }
console.log(again);
/* 结果：精确算出随机作答时每种人格的概率，再用真正的 score() 对照 */
let st = new Map([['0,0,0,0||0', 1]]);
for (const i of deal()) { const nx = new Map();
  for (const [key, w] of st) for (const o of BANK[i].o) { let [n, last, rep] = key.split('|'); n = n.split(',').map(Number); rep = +rep;
    for (const k of o.k) { const a = AXES.findIndex((x) => x.includes(k)); if (AXES[a][0] === k) n[a]++; if (a === 0) { if (k === last) rep = Math.min(2, rep + 1); last = k; } }
    const nk = `${n}|${last}|${rep}`; nx.set(nk, (nx.get(nk) || 0) + w / 4); } st = nx; }
const cnt = {}; let hid = 0;
for (const [key, w] of st) { const [n, , rep] = key.split('|'); if (rep < 2) { hid += w; continue; } const c = n.split(',').map((x, a) => AXES[a][x * 2 > per[a] ? 0 : 1]).join(''); cnt[c] = (cnt[c] || 0) + w; }
const M = 300000, got = {}; let gh = 0, qs;
for (let i = 0; i < M; i++) { if (i % 50 === 0) qs = deal(); const r = score(qs, qs.map(() => Math.random() * 4 | 0)); r.hidden ? gh++ : (got[r.code] = (got[r.code] || 0) + 1); if (r.bars.includes(50)) bad.push('打平了'); }
for (const c of codes) if (!cnt[c] || Math.abs((got[c] || 0) / M - cnt[c]) > 0.003) bad.push(`${c} 的概率不对`); if (Math.abs(gh / M - hid) > 0.003) bad.push('隐藏款的概率不对');
console.log('随机作答时每种人格', [...new Set(codes.map((c) => (cnt[c] * 100).toFixed(2) + '%'))].join(' ~ '), '｜隐藏款', (hid * 100).toFixed(2) + '%');
/* 每种人都能测出自己：一直选符合某一型的选项，必须得到那一型 */
for (const c of codes) for (const at of ['kc', 'sp', '']) { const qs = deal(at), r = score(qs, qs.map((i) => BANK[i].o.findIndex((o) => o.k.every((k) => c.includes(k))))); if (r.code !== c || r.hidden || r.bars.some((b) => b !== 0 && b !== 100)) bad.push(`一直选 ${c} 却得到 ${r.code}`); }
/* 名字和关系 */
if (codes.length !== 16 || Object.keys(BY).length !== 17 || Object.keys(RELATION).length !== 16) bad.push('人格、代号或关系的数量不对'); if (new Set([...codes.map((c) => TYPES[c].n), HIDDEN.n]).size !== 17) bad.push('名字重复');
for (const c of codes) { if (mate(mate(c)) !== c || rival(rival(c)) !== c) bad.push(`${c} 的关系不是互相的`); if (relation(letters(c), letters(mate(c)))[0] !== '最佳队友' || relation(letters(c), letters(rival(c)))[0] !== '冤家') bad.push(`${c} 的队友或冤家对不上`); }
for (const a in BY) for (const b in BY) if (!relation(a, b) || relation(a, b)[0] !== relation(b, a)[0]) bad.push(`${a} 和 ${b} 的关系不对`);
if (bad.length) { console.error('\n问题：\n' + [...new Set(bad)].slice(0, 40).join('\n')); process.exit(1); } console.log('全部通过');
