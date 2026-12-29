/* node test/check.js：检查题目和结果，并算出每种结果的概率 */
const { AXES, QUESTIONS, TYPES, HIDDEN, score, mate, rival, BY, letters, relation, RELATION } = require('../js/quiz.js');
const bad = [], seen = AXES.map(() => 0), side = {};
QUESTIONS.forEach((q, i) => {
  if (q.o.length !== 4) bad.push(`第 ${i + 1} 题不是四个选项`);
  const ax = [0, 1].map((j) => [...new Set(q.o.map((o) => AXES.findIndex((a) => a.includes(o.k[j]))))]);
  if (ax.some((a) => a.length !== 1) || ax[0][0] === ax[1][0]) bad.push(`第 ${i + 1} 题的轴不对`);
  if (new Set(q.o.map((o) => o.k.join(''))).size !== 4) bad.push(`第 ${i + 1} 题选项重复`);
  ax.flat().forEach((a) => seen[a]++);
  q.o.forEach((o) => { o.k.forEach((k) => (side[k] = (side[k] || 0) + 1)); if (o.t.length > 30) bad.push(`第 ${i + 1} 题选项太长：${o.t}`); });
});
seen.forEach((n, a) => { if (n % 2 === 0) bad.push(`${AXES[a].join('/')} 出现 ${n} 次，会打平`); });
const codes = Object.keys(TYPES);
if (codes.length !== 16) bad.push('不是 16 型');
if (new Set([...codes.map((c) => TYPES[c].n), HIDDEN.n]).size !== 17) bad.push('名字重复');
for (const c of codes) { if (!TYPES[mate(c)] || !TYPES[rival(c)]) bad.push(`${c} 没有队友或冤家`); if (mate(mate(c)) !== c || rival(rival(c)) !== c) bad.push(`${c} 的关系不是互相的`); }
/* 精确概率：逐题合并相同的状态，等于把 4^12 种答案全部算过 */
let st = new Map([['0,0,0,0||1', 1]]);
for (const q of QUESTIONS) { const nx = new Map();
  for (const [key, w] of st) for (const o of q.o) {
    let [n, last, alt] = key.split('|'); n = n.split(',').map(Number);
    for (const k of o.k) { const a = AXES.findIndex((x) => x.includes(k)); if (AXES[a][0] === k) n[a]++; if (a === 0) { if (k === last) alt = '0'; last = k; } }
    const nk = `${n}|${last}|${alt}`; nx.set(nk, (nx.get(nk) || 0) + w);
  } st = nx; }
const N = 4 ** 12, cnt = {}; let hid = 0;
for (const [key, w] of st) { const [n, , alt] = key.split('|'); if (alt === '1') { hid += w; continue; }
  const c = n.split(',').map((x, a) => AXES[a][x * 2 > seen[a] ? 0 : 1]).join(''); cnt[c] = (cnt[c] || 0) + w; }
/* 再用真正的 score() 随机跑 40 万次，对照精确概率 */
const M = 400000, got = {}; let gh = 0;
for (let i = 0; i < M; i++) { const r = score(QUESTIONS.map(() => Math.random() * 4 | 0)); r.hidden ? gh++ : (got[r.code] = (got[r.code] || 0) + 1); }
for (const c of codes) if (Math.abs((got[c] || 0) / M - (cnt[c] || 0) / N) > 0.003) bad.push(`${c} 的实际概率不对`);
if (Math.abs(gh / M - hid / N) > 0.002) bad.push('隐藏款的实际概率不对');
if (Object.keys(BY).length !== 17) bad.push('字母代号重复');
if (Object.keys(RELATION).length !== 16) bad.push('关系不满 16 种');
for (const c of codes) { if (relation(letters(c), letters(mate(c)))[0] !== '最佳队友') bad.push(`${c} 的最佳队友对不上`); if (relation(letters(c), letters(rival(c)))[0] !== '冤家') bad.push(`${c} 的冤家对不上`); }
for (const a in BY) for (const b in BY) if (!relation(a, b) || relation(a, b)[0] !== relation(b, a)[0]) bad.push(`${a} 和 ${b} 的关系不对`);
console.log('每条轴出现次数', AXES.map((a, i) => `${a.join('/')} ${seen[i]}`).join('，'));
console.log('每种结果的概率（随机作答）', [...new Set(codes.map((c) => ((cnt[c] || 0) / N * 100).toFixed(2) + '%'))].join(' ~ '), '｜隐藏款', (hid / N * 100).toFixed(2) + '%');
if (codes.some((c) => !cnt[c])) bad.push('有抽不到的结果');
if (bad.length) { console.error('\n问题：\n' + bad.join('\n')); process.exit(1); } console.log('全部通过');
