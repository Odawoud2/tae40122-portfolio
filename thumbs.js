// Topic sketches for each session (16:9 vector line art, no video content)
const N = '#14213d', T = '#0e7c86', G = '#c9973b', S = '#f6f1e9', L = '#e3dccf';
const wrap = (inner, bg = S) => `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="320" height="180" fill="${bg}"/>
<g fill="none" stroke="${N}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
const lines = (x, y, w, n, gap = 9, c = N, op = .35) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gap}h${w - (i % 3) * 12}" stroke="${c}" opacity="${op}"/>`).join('');

module.exports = {
  // Reviewing the TOR and identifying scope elements
  tor: wrap(`<rect x="86" y="26" width="104" height="130" rx="6" fill="#fff"/>
    <path d="M102 44h50" stroke-width="3"/>${lines(102, 60, 72, 9)}
    <rect x="100" y="80" width="62" height="7" fill="${G}" stroke="none" opacity=".55"/>
    <rect x="100" y="107" width="54" height="7" fill="${G}" stroke="none" opacity=".55"/>
    <circle cx="196" cy="112" r="26" fill="#fff" fill-opacity=".6" stroke="${T}" stroke-width="3"/><path d="M215 131l26 24" stroke="${T}" stroke-width="6"/>
    <g stroke="${T}"><path d="M232 40l8 8 14-16"/><path d="M232 64l8 8 14-16"/><path d="M232 88l8 8 14-16" opacity=".4"/></g>`),

  // Drafting the Project Charter as a team
  charter: wrap(`<rect x="70" y="20" width="120" height="142" rx="6" fill="#fff"/>
    <path d="M86 38h88" stroke-width="3"/><path d="M86 48h60" opacity=".4"/>
    <rect x="86" y="60" width="40" height="30" rx="3" fill="${T}" fill-opacity=".12" stroke="${T}"/><rect x="134" y="60" width="40" height="30" rx="3" fill="${G}" fill-opacity=".18" stroke="${G}"/>
    <rect x="86" y="98" width="40" height="30" rx="3" fill="${G}" fill-opacity=".18" stroke="${G}"/><rect x="134" y="98" width="40" height="30" rx="3" fill="${T}" fill-opacity=".12" stroke="${T}"/>
    <path d="M90 148c10-8 18 6 28-2s14-4 22 0" stroke="${N}"/>
    <g stroke="${T}"><circle cx="232" cy="56" r="11"/><path d="M214 92c2-14 34-14 36 0"/><circle cx="262" cy="86" r="9"/><path d="M247 116c2-11 28-11 30 0"/><circle cx="226" cy="118" r="9"/><path d="M211 148c2-11 28-11 30 0"/></g>
    <path d="M200 80l-10 4" stroke="${G}"/><path d="M204 124l-14-6" stroke="${G}"/>`),

  // Governance workflow, PMO feedback and authorisation
  governance: wrap(`<rect x="24" y="66" width="62" height="44" rx="8" fill="#fff"/><path d="M36 82h38M36 92h26" opacity=".4"/>
    <path d="M90 88h26" stroke="${T}"/><path d="M110 82l7 6-7 6" stroke="${T}"/>
    <rect x="122" y="60" width="72" height="56" rx="8" fill="#fff" stroke="${T}"/><text x="158" y="93" text-anchor="middle" font-family="Inter,Arial" font-size="15" font-weight="700" fill="${T}" stroke="none">PMO</text>
    <path d="M158 56c0-26 -60-30 -86 6" stroke="${G}" stroke-dasharray="5 5"/><path d="M76 56l-4 8 9 0" stroke="${G}"/>
    <path d="M198 88h26" stroke="${T}"/><path d="M218 82l7 6-7 6" stroke="${T}"/>
    <rect x="232" y="56" width="64" height="66" rx="8" fill="#fff"/><path d="M244 72h40M244 82h28" opacity=".4"/>
    <circle cx="264" cy="104" r="14" fill="${T}" fill-opacity=".12" stroke="${T}"/><path d="M257 104l5 5 9-10" stroke="${T}" stroke-width="3"/>
    <text x="158" y="150" text-anchor="middle" font-family="Inter,Arial" font-size="11" fill="${N}" stroke="none" opacity=".6">submit · review · revise · authorise</text>`),

  // Preparing a Work Breakdown Structure
  wbs: wrap(`<rect x="128" y="18" width="64" height="28" rx="5" fill="${N}" stroke="${N}"/>
    <path d="M160 46v14M64 60h192M64 60v12M160 60v12M256 60v12"/>
    ${[64, 160, 256].map(x => `<rect x="${x - 34}" y="72" width="68" height="26" rx="5" fill="#fff" stroke="${T}"/>
    <path d="M${x - 22} 98v12M${x - 22} 110h8M${x - 22} 128h8M${x - 22} 98v30"/>
    <rect x="${x - 14}" y="103" width="44" height="14" rx="3" fill="${G}" fill-opacity=".22" stroke="${G}"/><rect x="${x - 14}" y="121" width="44" height="14" rx="3" fill="${G}" fill-opacity=".22" stroke="${G}"/>`).join('')}
    <text x="160" y="164" text-anchor="middle" font-family="Inter,Arial" font-size="11" fill="${N}" stroke="none" opacity=".6">100% of the scope, broken into work packages</text>`),

  // Preparing a time schedule (durations, Gantt chart, project calendar)
  schedule: wrap(`<rect x="22" y="24" width="190" height="132" rx="6" fill="#fff"/>
    <path d="M70 24v132" opacity=".3"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M30 ${46 + i * 18}h30" opacity=".35"/>`).join('')}
    ${[[74, 46, 40, T], [110, 64, 52, T], [110, 82, 30, G], [158, 100, 36, T], [150, 118, 28, G]].map(([x, y, w, c]) => `<rect x="${x}" y="${y - 6}" width="${w}" height="11" rx="3" fill="${c}" fill-opacity=".8" stroke="none"/>`).join('')}
    <path d="M196 136l8 -8 8 8-8 8z" fill="${N}"/>
    <rect x="228" y="44" width="72" height="76" rx="6" fill="#fff"/><path d="M228 62h72" /><path d="M244 36v14M284 36v14"/>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${236 + c * 15}" y="${70 + r * 12}" width="9" height="7" rx="1.5" fill="${r === 2 && c === 3 ? G : L}" stroke="none"/>`).join('')).join('')}
    <circle cx="282" cy="140" r="14" fill="#fff"/><path d="M282 132v8l6 4"/>`),

  // Workplace-based session on project time management
  workplace: wrap(`<rect x="34" y="118" width="252" height="10" rx="3" fill="${N}" fill-opacity=".15"/>
    <rect x="96" y="50" width="96" height="62" rx="5" fill="#fff"/><path d="M144 112v6M128 118h32"/>
    ${[[104, 64, 30], [118, 76, 44], [140, 88, 34], [150, 100, 30]].map(([x, y, w]) => `<rect x="${x}" y="${y - 4}" width="${w}" height="7" rx="2" fill="${T}" stroke="none" opacity=".8"/>`).join('')}
    <g stroke="${T}"><circle cx="232" cy="66" r="12"/><path d="M212 110c2-22 38-22 40 0"/></g>
    <g stroke="${G}"><circle cx="58" cy="70" r="11"/><path d="M40 110c2-20 34-20 36 0"/></g>
    <path d="M206 82c-8 2-14 6-18 12" stroke="${T}" stroke-dasharray="4 4"/>
    <rect x="200" y="22" width="58" height="26" rx="12" fill="#fff" stroke="${T}"/><path d="M212 35h34" stroke="${T}" opacity=".6"/>
    <text x="160" y="160" text-anchor="middle" font-family="Inter,Arial" font-size="11" fill="${N}" stroke="none" opacity=".6">learning on the job, at the learner's own desk</text>`),

  // Online session and knowledge questions
  knowledge: wrap(`<rect x="40" y="22" width="170" height="112" rx="8" fill="#fff"/><path d="M40 40h170" /><circle cx="52" cy="31" r="2.5" fill="${N}"/><circle cx="61" cy="31" r="2.5" fill="${N}"/>
    ${[[52, 50], [132, 50], [52, 92], [132, 92]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="66" height="34" rx="4" fill="${i === 0 ? T : L}" fill-opacity="${i === 0 ? .18 : 1}" stroke="none"/><circle cx="${x + 33}" cy="${y + 14}" r="7" fill="none" stroke="${i === 0 ? T : N}" opacity="${i === 0 ? 1 : .4}"/>`).join('')}
    <path d="M104 134v12M88 146h32"/>
    <path d="M226 40h62a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8h-40l-14 12v-12h-8a8 8 0 0 1-8-8v-34a8 8 0 0 1 8-8z" fill="#fff" stroke="${G}"/>
    <text x="257" y="76" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="30" font-weight="700" fill="${G}" stroke="none">?</text>
    <g stroke="${T}"><path d="M230 120l6 6 12-13"/><path d="M230 144l6 6 12-13"/><path d="M256 122h30M256 146h22" stroke="${N}" opacity=".4"/></g>`),

  // Baseline review assessment
  baseline: wrap(`<rect x="26" y="22" width="268" height="122" rx="6" fill="#fff"/>
    <path d="M26 42h268M110 22v122" opacity=".3"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M38 ${58 + i * 18}h56" opacity=".35"/>`).join('')}
    ${[[120, 58, 46], [160, 76, 60], [208, 94, 38], [228, 112, 48], [262, 130, 20]].map(([x, y, w]) => `<rect x="${x}" y="${y - 6}" width="${w}" height="11" rx="3" fill="${T}" fill-opacity=".85" stroke="none"/>`).join('')}
    <path d="M118 150h170" stroke="${G}" stroke-width="3"/><path d="M118 144v12M288 144v12" stroke="${G}" stroke-width="3"/>
    <text x="203" y="170" text-anchor="middle" font-family="Inter,Arial" font-size="11" fill="${G}" stroke="none" font-weight="600">BASELINE</text>
    <circle cx="62" cy="158" r="13" fill="#fff" stroke="${T}"/><path d="M56 158l4 4 8-9" stroke="${T}"/>`),

  // Responding to a schedule change
  change: wrap(`<rect x="26" y="22" width="268" height="128" rx="6" fill="#fff"/><path d="M26 42h268" opacity=".3"/>
    ${[[50, 60, 70], [110, 82, 60], [160, 104, 54], [200, 126, 48]].map(([x, y, w], i) => `<rect x="${x}" y="${y - 6}" width="${w}" height="11" rx="3" fill="${T}" fill-opacity="${i < 2 ? .85 : .2}" stroke="${i < 2 ? 'none' : T}" stroke-dasharray="4 3"/>`).join('')}
    ${[[184, 104, 54], [224, 126, 48]].map(([x, y, w]) => `<rect x="${x}" y="${y - 6}" width="${w}" height="11" rx="3" fill="${G}" fill-opacity=".9" stroke="none"/>`).join('')}
    <path d="M170 92c10 0 14 4 18 10" stroke="${G}"/><path d="M184 98l4 5 3-6" stroke="${G}"/>
    <path d="M240 30l12 20h-24z" fill="${G}" fill-opacity=".2" stroke="${G}"/><path d="M240 37v6M240 46v1" stroke="${G}" stroke-width="2.6"/>
    <text x="160" y="168" text-anchor="middle" font-family="Inter,Arial" font-size="11" fill="${N}" stroke="none" opacity=".6">a delay arrives: re-plan, re-baseline, report</text>`),
};
