/* 全部手画的 SVG。人物用零件拼，和《HFI重开模拟器》是同一批人。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  const K = '#2a2c33', P = '#e8506f', L = '#fbdce3', W = '#fff', Bl = '#2f5fb3', Y = '#ffd84d', S = '#ffe9d6';
  const svg = (vb, body, label) => `<svg viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

  /* 男生女生各八个发型。back 在头后面，top 在头上，front 垂在肩膀前面 */
  const tie = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${P}"/>`;
  const bangs = `<path d="M27 60q-5-42 33-42t33 42q-3-11-8-16H35q-5 5-8 16z" fill="${K}"/><path d="M48 44v-8M62 44v-9M75 44v-7" stroke="${S}" stroke-width="2"/>`;
  const part = `<path d="M26 62q-5-44 34-44t34 44q-4-17-15-25-13-4-19-13-6 9-19 13-11 8-15 25z" fill="${K}"/>`;
  const swept = `<path d="M27 60q-6-42 33-42t33 42q-3-12-10-18-26 0-38-14-3 16-18 32z" fill="${K}"/>`;
  const locks = `<path d="M27 58q-7 26-3 50 9 5 15-1-4-22-6-41zM93 58q7 26 3 50-9 5-15-1 4-22 6-41z" fill="${K}"/>`;
  const girl = [
    { back: `<path d="M25 48q-7 34 3 46h64q10-12 3-46z" fill="${K}"/>`, top: bangs },
    { back: `<path d="M25 48q-10 40-2 60h74q8-20-2-60z" fill="${K}"/>`, top: part, front: locks },
    { back: `<path d="M84 24q34-4 28 34-3 26-16 34 4-34-16-46z" fill="${K}"/>`, top: swept + tie(89, 28) },
    { back: '', top: part, front: `<g fill="${K}"><ellipse cx="25" cy="72" rx="7" ry="9"/><ellipse cx="22" cy="87" rx="7" ry="9"/><ellipse cx="21" cy="102" rx="6" ry="8"/><ellipse cx="95" cy="72" rx="7" ry="9"/><ellipse cx="98" cy="87" rx="7" ry="9"/><ellipse cx="99" cy="102" rx="6" ry="8"/></g>` + tie(21, 112) + tie(99, 112) },
    { back: `<circle cx="60" cy="13" r="11" fill="${K}"/>`, top: swept + `<path d="M50 20h20" stroke="${P}" stroke-width="5"/>` },
    { back: `<path d="M24 48q-12 14-6 26-6 12 2 22-2 10 8 14h64q10-4 8-14 8-10 2-22 6-12-6-26z" fill="${K}"/>`, top: swept, front: locks },
    { back: `<path d="M22 40q-20 6-16 34 4 14 14 18-2-24 8-38zM98 40q20 6 16 34-4 14-14 18 2-24-8-38z" fill="${K}"/>`, top: bangs + tie(24, 42) + tie(96, 42) },
    { back: `<path d="M25 48q-10 40-2 60h74q8-20-2-60z" fill="${K}"/>`, top: bangs + `<path d="M78 22l-12-7v14zM78 22l12-7v14z" fill="${P}"/>`, front: locks },
  ];
  const boy = [
    `<path d="M29 48q-2-29 31-29t31 29q-3-7-8-10-23-6-46 0-5 3-8 10z" fill="${K}"/>`,
    `<path d="M28 50q-4-33 32-33t32 33l-7-13q-24 1-36-9-7 9-21 22z" fill="${K}"/>`,
    `<path d="M28 48l-3-15 9 2-1-14 13 6 6-15 11 11 11-9 4 13 13-4-2 13 6 2-3 11-8-10-10 4-12-5-12 6-12-5z" fill="${K}"/>`,
    `<path d="M28 53q-5-36 32-36t32 36q-4-13-13-18-13-3-19-10-6 7-19 10-9 5-13 18z" fill="${K}"/>`,
    `<path d="M29 48q-6-10 0-19 9-20 38-17 28 2 24 36l-6-11q-26 0-38-7-9 5-18 18z" fill="${K}"/>`,
    `<path d="M28 51q-5-32 32-33 37 1 32 33-5-5-7-13-11 6-25 3-6 6-14 3-9 2-18 7z" fill="${K}"/><path d="M52 19q-2-10-10-10M64 18q4-9 12-7"/>`,
    `<path d="M28 48q-8-7-1-15-3-10 8-13 3-10 14-7 8-8 17-1 11-4 15 5 11 2 9 13 8 9 2 18-5-6-9-9-8 4-13-1-8 5-15 0-8 5-14 1-7 3-13 9z" fill="${K}"/>`,
    `<path d="M28 51q-4-33 32-33t32 33l-7-9H35z" fill="${K}"/>`,
  ];
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${K}" stroke="none"/>`;
  const faces = {
    blank: dot(47, 58) + dot(73, 58) + `<path d="M54 72h12"/>`,
    smile: dot(47, 58) + dot(73, 58) + `<path d="M51 69q9 9 18 0"/>`,
    grin: `<path d="M43 59q4-6 8 0M69 59q4-6 8 0"/><path d="M49 67h22q-2 12-11 12t-11-12z" fill="${W}"/>`,
    smirk: `<path d="M42 57h10M68 57h10"/>` + dot(49, 60) + dot(75, 60) + `<path d="M55 72q8 1 13-5"/>`,
    sleep: `<path d="M42 58q5 5 10 0M68 58q5 5 10 0"/><path d="M56 72q4 4 8 0"/>`,
    focus: `<path d="M41 50l11 3M79 50l-11 3"/>` + dot(47, 59) + dot(73, 59) + `<path d="M55 73h10"/>`,
    tired: `<path d="M42 57h10M68 57h10"/>` + dot(47, 60) + dot(73, 60) + `<path d="M42 66q5 3 10 0M68 66q5 3 10 0" stroke="${P}" stroke-width="2"/><path d="M55 75q5-3 10 0"/>`,
    sad: dot(47, 60) + dot(73, 60) + `<path d="M41 53l9-3M79 53l-9-3M52 75q8-7 16 0"/><path d="M78 65q5 7 0 9t0-9z" fill="#bcd9ff" stroke-width="2"/>`,
    cry: `<path d="M42 58q5-5 10 0M68 58q5-5 10 0M50 77q10-10 20 0z"/><path d="M45 62v18M75 62v18" stroke="#8fbcf5" stroke-width="5"/>`,
  };
  /* 每种人格手里的东西 */
  const props = {
    list: `<rect x="80" y="84" width="30" height="38" rx="3" fill="${W}"/><path d="M85 94l3 3 5-6M85 108l3 3 5-6M98 95h7M98 109h7"/>`,
    badges: `<path d="M44 92l-6 18M60 96v16M76 92l6 18" stroke="${P}"/><rect x="27" y="108" width="20" height="14" rx="2" fill="${Y}"/><rect x="50" y="110" width="20" height="14" rx="2" fill="${W}"/><rect x="73" y="108" width="20" height="14" rx="2" fill="${Bl}"/>`,
    hose: `<rect x="84" y="90" width="20" height="33" rx="7" fill="#e5533d"/><path d="M94 90v-7M86 83h16M86 83q-10 2-10 16"/><path d="M88 105h12" stroke="${W}"/>`,
    alarm: `<circle cx="95" cy="105" r="16" fill="#e5533d"/><circle cx="95" cy="105" r="10" fill="${W}"/><path d="M95 99v6h5M83 92l-5-5M107 92l5-5"/>`,
    lens: `<path d="M88 106l-9 14" stroke-width="6"/><circle cx="96" cy="95" r="13" fill="#d8ecff"/><path d="M90 92h12M90 98h8" stroke-width="2"/>`,
    trophy: `<path d="M82 86h26v10q0 13-13 13t-13-13z" fill="${Y}"/><path d="M82 89h-7q0 11 9 11M108 89h7q0 11-9 11M95 109v8M85 121h20"/>`,
    pad: `<path d="M78 94q-6 24 4 26 5 0 8-8h12q3 8 8 8 10-2 4-26-18-8-36 0z" fill="${Bl}"/><path d="M88 97v8M84 101h8" stroke="${W}"/><circle cx="103" cy="99" r="2.6" fill="${Y}" stroke="none"/><circle cx="107" cy="104" r="2.6" fill="${Y}" stroke="none"/>`,
    moon: `<path d="M100 8a15 15 0 1 0 13 23 13 13 0 0 1-13-23z" fill="${Y}"/><rect x="74" y="98" width="38" height="24" rx="3" fill="${Bl}"/><path d="M88 110h10" stroke="${W}"/>`,
    bowl: `<path d="M76 100h38l-6 22H82z" fill="#e5533d"/><path d="M78 100q2-12 17-12t17 12z" fill="${W}"/><ellipse cx="90" cy="94" rx="7" ry="4" fill="#9a5a35"/><circle cx="103" cy="95" r="4" fill="${Y}"/><path d="M106 88l9-20M111 90l8-17"/>`,
    horn: `<path d="M80 100l28-14v34l-28-12z" fill="#e5533d"/><path d="M80 100v8h-6v-8zM84 110l3 11h6l-2-8" fill="${W}"/><path d="M113 95l5-3M114 103h6M113 111l5 3"/>`,
    thumb: `<path d="M86 102l8-17q7 0 5 9l-1 5h12q4 1 3 5l-3 14q-1 3-5 3H86z" fill="${S}"/><rect x="77" y="101" width="9" height="21" rx="2" fill="${Bl}"/>`,
    tea: `<path d="M82 92h22l-4 30H86z" fill="${L}"/><path d="M79 91h28M94 91l5-16"/><g fill="${K}" stroke="none"><circle cx="89" cy="115" r="2.6"/><circle cx="96" cy="116" r="2.6"/><circle cx="92" cy="109" r="2.6"/></g>`,
    tofu: `<path d="M70 98l10-8h36l-8 8z" fill="${W}"/><path d="M70 98h38v24H70z" fill="${W}"/><path d="M108 98l8-8v23l-8 9z" fill="#cfe0f5"/><path d="M70 106h38M70 114h38" stroke="${Bl}" stroke-width="2"/>`,
    planet: `<circle cx="97" cy="102" r="13" fill="#3aa17e"/><path d="M85 108q-12 7-9 10 6 4 26-9 18-12 15-17-2-3-11 1"/><path d="M92 97q4-3 7 0" stroke="${W}"/>`,
    curtain: `<path d="M-4 6h128" stroke-width="5"/><path d="M0 8q10 28 2 58 6 32 0 64h20q-4-34 4-58 4-34 0-64z" fill="#3aa17e"/><path d="M120 8q-10 28-2 58-6 32 0 64H98q4-34-4-58-4-34 0-64z" fill="#3aa17e"/><path d="M12 12q5 30-1 54 4 30 0 62M108 12q-5 30 1 54-4 30 0 62" stroke-width="2"/>`,
    ask: `<path d="M92 92q0-10 10-10t10 9-10 13v5" stroke-width="6"/><circle cx="102" cy="119" r="4" fill="${K}" stroke="none"/>`,
    band: `<path d="M29 43q31-12 62 0" stroke="#e5533d" stroke-width="8"/><path d="M99 34q6 8 0 11t0-11zM108 50q5 7 0 9t0-9z" fill="#bcd9ff" stroke-width="2"/><path d="M76 98h26v24H76z" fill="#c3a2ea"/><ellipse cx="102" cy="110" rx="9" ry="12" fill="${W}"/><path d="M102 104q4 1 4 6t-4 6-3-5" stroke-width="2"/>`,
  };
  H.HAIRS = 8;
  /* look: sex 'm' 男生 / 'f' 女生，hair 0–7，glasses，prop，cap */
  H.avatar = function (look = {}, face, label) {
    const m = look.sex === 'm', h = (look.hair || 0) % 8, g = girl[h];
    const glasses = look.glasses === 1 ? `<circle cx="47" cy="59" r="9"/><circle cx="73" cy="59" r="9"/><path d="M56 58h8"/>`
      : look.glasses === 2 ? `<path d="M36 53h48" stroke-width="4"/><path d="M38 54h18q0 13-9 13t-9-13zM64 54h18q0 13-9 13t-9-13z" fill="${K}"/>` : '';
    const cap = look.cap ? `<path d="M22 26L60 10l38 16-38 16z" fill="${K}"/><path d="M94 27v20" stroke="${Y}" stroke-width="4"/><circle cx="94" cy="49" r="4" fill="${Y}" stroke="none"/>` : '';
    const f = face || look.face || 'blank';
    const body = m
      ? `<path d="M13 126q0-29 31-33h32q31 4 31 33z" fill="${W}"/><path d="M46 93l14 11 14-11" fill="${W}"/><path d="M60 104l-5 5 3 4-4 13h12l-4-13 3-4z" fill="${Bl}"/>`
      : `<path d="M23 126q0-28 24-32h26q24 4 24 32z" fill="${W}"/><path d="M60 104l-13-8v15zM60 104l13-8v15z" fill="${P}"/>`;
    const head = m
      ? `<circle cx="29" cy="60" r="6" fill="${S}"/><circle cx="91" cy="60" r="6" fill="${S}"/><path d="M29 50q0-26 31-26t31 26v12q0 27-31 27T29 62z" fill="${S}"/>`
      : `<ellipse cx="60" cy="56" rx="31" ry="32" fill="${S}"/>`;
    const brows = m && !['focus', 'sad', 'cry'].includes(f) ? `<path d="M41 49h11M68 49h11" stroke-width="4.5"/>` : '';
    const lash = m || look.glasses || ['sleep', 'cry', 'grin'].includes(f) ? '' : ['smirk', 'tired', 'focus'].includes(f) ? `<path d="M42 57l-3-3M78 57l3-3" stroke-width="2.4"/>`
      : `<path d="M39 53q2 3 3 3 4-6 10-2M81 53q-2 3-3 3-4-6-10-2" stroke-width="2.4"/>`;
    return svg('0 0 120 126', (m ? '' : g.back) + body +
      `<path d="M52 82v12q8 7 16 0V82z" fill="${S}"/>` + head +
      `<path d="M37 69h6M77 69h6" stroke="${P}" stroke-width="4" opacity="${m ? '.3' : '.65'}"/>` +
      (faces[f] || faces.blank) + brows + lash + glasses + (m ? boy[h] : g.top + (g.front || '')) + (props[look.prop] || '') + cap, label);
  };

  /* 每种人格的长相；男女都用同一套表情和道具 */
  const LOOK = {
    JZQW: [4, 'smile', 'list', 1], JZQL: [2, 'grin', 'badges'], JGQW: [0, 'focus', 'hose'], JGQL: [5, 'smirk', 'alarm'],
    JZDW: [3, 'focus', 'lens', 1], JZDL: [7, 'smirk', 'trophy'], JGDW: [1, 'tired', 'pad'], JGDL: [6, 'tired', 'moon'],
    TZQW: [6, 'smile', 'bowl'], TZQL: [2, 'grin', 'horn'], TGQW: [1, 'smile', 'thumb'], TGQL: [5, 'smirk', 'tea', 2],
    TZDW: [4, 'sleep', 'tofu'], TZDL: [7, 'blank', 'planet'], TGDW: [3, 'sleep', 'curtain'], TGDL: [0, 'blank', 'ask'], JTJT: [4, 'grin', 'band'],
  };
  H.person = (id, sex, label) => { const [hair, face, prop, glasses] = LOOK[id]; return H.avatar({ sex, hair, prop, glasses }, face, label); };
  H.camel = () => svg('0 0 100 96', `<path d="M20 88V60q-4-8 0-14 4-18 13-18 8 0 10 14 4-20 13-20 9 0 12 22 6-2 7-12V22q-1-9 9-10l3-5 4 6q8 1 9 9-1 7-10 7l-3 1v14q-1 16-15 22v22" fill="${Y}"/><path d="M30 88V66M62 88V68M20 56q-8 4-8 14"/>${dot(84, 19)}<path d="M34 42q9 8 24 0l5 16H31z" fill="${P}"/><path d="M96 27q4 6-2 12" stroke="${Bl}"/>`);

  /* 自己画的粗体字母，代号和标题都用它 */
  const GL = {
    J: 'M60 0V60C60 78 52 88 37 88S12 80 12 64', T: 'M0 12H80M40 12V100', Z: 'M4 12H63L17 88H78', G: 'M70 33C66 19 56 12 42 12C23 12 12 26 12 50S23 88 42 88C58 88 68 80 68 56H42',
    Q: 'M40 12C22 12 12 26 12 50S22 88 40 88S68 74 68 50S58 12 40 12ZM45 60L70 92', D: 'M12 0V100M12 12H32C56 12 68 26 68 50S56 88 32 88H12', W: 'M8 0L24 86L42 24L60 86L76 0', L: 'M14 0V88H76',
    H: 'M12 0V100M68 0V100M12 50H68', F: 'M14 100V0M14 12H74M14 52H62', B: 'M14 0V100M14 12H42C64 12 64 49 42 49H14M42 49C70 49 70 88 42 88H14', I: 'M14 0V100',
  };
  H.word = function (t, color = '#1f2a44', label = t) {
    let x = 0; const p = [...t].map((c) => { const s = `<path transform="translate(${x} 0)" d="${GL[c]}"/>`; x += { I: 40, W: 98, F: 86, B: 86, L: 88 }[c] || 94; return s; }).join('');
    return `<svg viewBox="-4 -1 ${x - 6} 102" role="img" aria-label="${label}" fill="none" stroke="${color}" stroke-width="23" stroke-linejoin="round">${p}</svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
