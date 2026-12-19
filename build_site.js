// Builds index.html for the public TAE40122 e-portfolio from data.json
const fs = require('fs');
const d = JSON.parse(fs.readFileSync(__dirname + '/data.json', 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const U = d.u;
const TH = require('./thumbs.js');
const EMBED = id => `https://studentbhtafeedu-my.sharepoint.com/personal/s10186097_student_bhtafe_edu_au/_layouts/15/embed.aspx?UniqueId=${id}&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create`;
const gallery = [
  { h: 'Group delivery', unit: { code: 'BSBPMG420', name: 'Apply project scope management techniques', qual: 'BSB40920 Certificate IV in Project Management Practice (core unit)', desc: 'The skills and knowledge to contribute to a project\'s scope by helping to identify its objectives, deliverables, constraints, assumptions and outcomes, for people who support project managers and team members.', tae: [['Cluster 3', 'TAEDEL411 · TAEDEL412', 'Sessions 1–3'], ['Cluster 2', 'TAELLN422', 'Session 1']] }, items: [
    ['vg1', 'tor', 'Group Session 1', 'Reviewing the terms of reference and identifying scope elements'],
    ['vg2', 'charter', 'Group Session 2', 'Drafting the Project Charter as a team'],
    ['vg3', 'governance', 'Group Session 3', 'Governance workflow, PMO feedback and authorisation'] ] },
  { h: 'Individual delivery in the workplace', unit: { code: 'BSBPMG421', name: 'Apply project time management techniques', qual: 'BSB40920 Certificate IV in Project Management Practice (core unit)', desc: 'The skills and knowledge to assist with project scheduling, apply and monitor the agreed schedule, and evaluate how well time was managed, for project practitioners in a support role.', tae: [['Stand-alone', 'TAEDEL311', 'Sessions 1–2'], ['Cluster 3', 'TAEDEL412', 'Session 3']] }, items: [
    ['vi1', 'wbs', 'Individual Session 1', 'Preparing a Work Breakdown Structure'],
    ['vi2', 'schedule', 'Individual Session 2', 'Preparing a time schedule: durations, Gantt chart and project calendar'],
    ['vi3', 'workplace', 'Individual Session 3', 'Workplace-based learning session, 17 August 2026'] ] },
  { h: 'Online delivery on Microsoft Teams', unit: { code: 'BSBPMG531', name: 'Manage project time', qual: 'Diploma-level project management unit', desc: 'The skills and knowledge to manage time during projects: determining the project schedule, implementing and monitoring it, and assessing time management outcomes, for people who manage and lead projects.', tae: [['Cluster 5', 'TAEDEL405 · TAEASS404', 'All three sessions']] }, items: [
    ['rec1', 'knowledge', 'Online Session 1', 'Session 1 and knowledge questions, 8 December 2026'],
    ['rec2', 'baseline', 'Baseline review', 'Baseline review assessment, 8 December 2026'],
    ['rec3', 'change', 'Online Session 2', 'Responding to a schedule change, 10 December 2026'] ] },
];
const ucard = u => `<aside class="unit"><p class="u-eye">Unit delivered</p><p class="u-code">${u.code}</p><h4>${esc(u.name)}</h4><p class="u-desc">${esc(u.desc)}</p><dl><dt>Qualification</dt><dd>${esc(u.qual)}</dd></dl></aside>`;
const ev = t => `<div class="evfor"><span class="evl">Evidence for</span>${t.map(([c, u, n]) => `<span class="chip"><b>${esc(c)}</b>${esc(u)}<i>${esc(n)}</i></span>`).join('')}</div>`;
const vcard = ([k, th, t, d]) => `<button class="vc" data-embed="${esc(EMBED(U.ids[k]))}" data-link="${U[k]}" data-title="${esc(t + ': ' + d)}"><span class="th">${TH[th]}<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="lock">Box Hill sign-in</span></span><span class="vt"><strong>${esc(t)}</strong><span>${esc(d)}</span></span></button>`;
const videoSection = `<section class="block" id="teaching"><div class="wrap">
<p class="eyebrow">Teaching in action</p><h2>Session recordings</h2>
<p class="muted">Nine recorded sessions from face-to-face, workplace and online delivery. The recordings are stored in my Box Hill OneDrive and play only for people signed in with a Box Hill Institute account, to protect the privacy of my learners.</p>
${gallery.map(g => `<div class="vg"><h3>${esc(g.h)}</h3><div class="vg-row">${ucard(g.unit)}<div class="vcol">${ev(g.unit.tae)}<div class="vids">${g.items.map(vcard).join('')}</div></div></div></div>`).join('')}
</div></section>`;
const short = { c1: 'Cluster 1', d411: 'Stand-alone unit', c2: 'Cluster 2', d311: 'Stand-alone unit', c3: 'Cluster 3', c4: 'Cluster 4', c5: 'Cluster 5' };
const linkLabel = u => /youtube|:v:/.test(u) ? 'Watch' : /sites\//.test(u) ? 'Teams site' : 'Open';
const refl = rs => rs.map(r => `<details class="refl"><summary>${esc(r.q)}</summary>${r.a.map(x => `<p>${esc(x)}</p>`).join('')}</details>`).join('');

const navLabel = { c1: ['Cluster 1', 'Work effectively in VET'], d411: ['TAEDES411', 'Training products'], c2: ['Cluster 2', 'Design and foundation skills'], d311: ['TAEDEL311', 'Work skill instruction'], c3: ['Cluster 3', 'Facilitate learning'], c4: ['Cluster 4', 'Assessment and validation'], c5: ['Cluster 5', 'Online delivery'] };
const sideNav = `<nav class="side" aria-label="Clusters and units"><p class="side-h">Clusters and units</p><ol>${d.sections.map((s, i) => `<li><a href="#${s.id}" data-id="${s.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span><b>${navLabel[s.id][0]}</b><small>${navLabel[s.id][1]}</small></span></a></li>`).join('')}</ol><a class="side-rec" href="#teaching">Session recordings ↓</a></nav>`;
const sections = d.sections.map((s, i) => `
<section class="cluster" id="${s.id}">
  <div class="cl-head">
    <span class="cl-num">${String(i + 1).padStart(2, '0')}</span>
    <div><p class="eyebrow">${esc(short[s.id])}</p><h3>${esc(s.title.replace(/^(Cluster \d|Stand-alone unit): /, ''))}</h3><p class="units">${esc(s.units.replace(/ \| /g, ' · '))}</p></div>
    <a class="btn ghost" href="${s.folder}" target="_blank" rel="noopener">Evidence folder <span aria-hidden="true">↗</span></a>
  </div>
  <ul class="ev">${s.evidence.map(([e, f, u]) => `<li><div><strong>${esc(e)}</strong><small>${esc(f)}</small></div><a href="${u}" target="_blank" rel="noopener">${linkLabel(u)} ↗</a></li>`).join('')}</ul>
  ${s.id === 'c1' ? `<figure class="fig"><a href="assets/vet-landscape.jpg" target="_blank" rel="noopener"><img src="assets/vet-landscape.jpg" alt="The VET landscape for a project management practitioner: the VET learner at the centre, surrounded by trainers and assessors, training providers, workplaces and employers, clients and stakeholders, regulators, industry bodies, government and policy, technology and tools, and society and environment" loading="lazy" width="1600" height="900"></a><figcaption><strong>E1.3 VET Landscape activity.</strong> My map of the VET landscape for a project management practitioner, with the learner at the centre and the people, organisations and systems that shape their training around them. Select the image to enlarge it.</figcaption></figure>` : ''}
  <div class="refls">${s.reflections === 'philosophy' ? `<p class="muted">Reflections for this cluster are my <a href="#philosophy">VET Trainer Philosophy</a> answers.</p>` : refl(s.reflections)}</div>
</section>`).join('');

const html = `<!DOCTYPE html>
<html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Osama Dawoud · TAE40122 e-Portfolio</title>
<meta name="description" content="Professional e-portfolio for the TAE40122 Certificate IV in Training and Assessment, Box Hill Institute, 2026.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--ink:#14213d;--teal:#0e7c86;--sand:#f6f1e9;--paper:#fffdf9;--line:#e3dccf;--muted:#5d6472;--gold:#c9973b}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font:16px/1.65 Inter,system-ui,sans-serif;color:var(--ink);background:var(--paper)}
a{color:var(--teal)}h1,h2,h3{font-family:Fraunces,Georgia,serif;line-height:1.15;margin:0}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
nav{position:sticky;top:0;z-index:5;background:rgba(255,253,249,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;gap:22px;align-items:center;height:60px;overflow-x:auto;white-space:nowrap}
nav .brand{font-family:Fraunces,serif;font-weight:700;margin-right:auto}nav a{text-decoration:none;color:var(--ink);font-size:14px}nav a:hover{color:var(--teal)}
.hero{background:var(--ink);color:#fff;padding:96px 0 80px;position:relative;overflow:hidden}
.hero:after{content:"";position:absolute;right:-120px;top:-120px;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,var(--teal),transparent 70%);opacity:.55}
.hero .eyebrow{color:var(--gold)}.hero h1{font-size:clamp(38px,6vw,64px);max-width:760px}
.hero p.lead{font-size:19px;max-width:640px;color:#d7dcea;margin:20px 0 32px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:600;color:var(--teal);margin:0 0 10px}
.btn{display:inline-flex;gap:8px;align-items:center;padding:12px 20px;border-radius:999px;background:var(--gold);color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
.btn.ghost{background:transparent;border:1px solid var(--line);color:var(--ink);padding:9px 16px;font-size:14px}.hero .btn.ghost{color:#fff;border-color:#ffffff55}
.upd{margin:12px 0 0;font-size:13px;color:#b9c1d6;position:relative;z-index:1}
.stats{display:flex;flex-wrap:wrap;gap:36px;margin-top:48px;position:relative;z-index:1}.stats b{display:block;font-family:Fraunces,serif;font-size:34px}.stats span{color:#b9c1d6;font-size:14px}
.notice{background:#fff7e6;border:1px solid #f0d9a8;border-radius:14px;padding:18px 22px;margin:-28px auto 0;position:relative;z-index:2;max-width:1072px;box-shadow:0 10px 30px #14213d14}
section.block{padding:84px 0}section.block h2{font-size:clamp(30px,4vw,42px);margin-bottom:12px}.muted{color:var(--muted)}
.toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:20;width:min(880px,calc(100% - 32px));display:flex;gap:14px;align-items:flex-start;background:#b42318;color:#fff;border-radius:14px;padding:16px 18px 16px 22px;box-shadow:0 16px 40px #14213d40}
.toast[hidden]{display:none}.toast p{margin:0;font-size:14.5px;line-height:1.55}.toast button{all:unset;cursor:pointer;font-size:24px;line-height:1;padding:0 4px;opacity:.9}.toast button:hover{opacity:1}
.intro{display:grid;grid-template-columns:1fr 2fr;gap:48px;align-items:start}.intro-body p{margin:0 0 16px;font-size:16.5px}
@media(max-width:800px){.intro{grid-template-columns:1fr;gap:16px}}
.cl-layout{display:grid;grid-template-columns:230px 1fr;gap:36px;align-items:start;margin-top:8px}.cl-main>.cluster:first-child{margin-top:18px}
.side{position:sticky;top:80px;margin-top:18px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 10px 12px}
.side-h{margin:0 10px 8px;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--teal)}
.side ol{list-style:none;margin:0;padding:0}.side li a{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:10px;text-decoration:none;color:var(--ink);border-left:3px solid transparent}
.side li a:hover{background:var(--sand)}.side li a.on{background:#eef6f7;border-left-color:var(--teal)}
.side .n{font-family:Fraunces,serif;color:var(--gold);font-size:15px;line-height:1.3;min-width:20px}.side b{display:block;font-size:14px;font-weight:600}.side small{display:block;font-size:12.5px;color:var(--muted);line-height:1.35}
.side-rec{display:block;margin:10px 10px 2px;padding-top:10px;border-top:1px solid var(--line);font-size:13px;font-weight:600;text-decoration:none}
.cluster{scroll-margin-top:84px}
@media(max-width:900px){.cl-layout{display:block}.side{top:60px;z-index:4;margin:16px -24px 0;border-radius:0;border-left:0;border-right:0;padding:8px 12px;overflow-x:auto}.side-h,.side-rec,.side small{display:none}.side ol{display:flex;gap:6px}.side li a{white-space:nowrap;border-left:0;border-bottom:3px solid transparent;padding:6px 10px}.side li a.on{border-bottom-color:var(--teal)}}
.vg-row{display:grid;grid-template-columns:290px 1fr;gap:22px;margin-top:18px;align-items:stretch}.vcol{display:flex;flex-direction:column;gap:14px}.vg-row .vids{margin-top:0;align-items:start;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.unit{background:var(--ink);color:#fff;border-radius:16px;padding:24px 22px;position:relative;overflow:hidden;display:flex;flex-direction:column}
.unit:before{content:"";position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,var(--teal),transparent 70%);opacity:.5}
.u-eye{margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);position:relative}
.u-code{margin:0;font-family:Fraunces,serif;font-size:32px;font-weight:700;letter-spacing:.02em;position:relative}
.unit h4{font-family:Fraunces,serif;font-size:19px;font-weight:500;margin:4px 0 12px;line-height:1.25;color:#e9edf6;position:relative}
.u-desc{margin:0 0 16px;font-size:14px;line-height:1.55;color:#c9d0e0}
.unit dl{margin:auto 0 0;font-size:12.5px;border-top:1px solid #ffffff26;padding-top:12px}.unit dt{color:var(--gold);font-weight:600;text-transform:uppercase;letter-spacing:.08em;font-size:10.5px}.unit dd{margin:2px 0 10px;color:#e9edf6}
@media(max-width:900px){.vg-row{grid-template-columns:1fr}}
.evfor{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.evl{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-right:2px}
.chip{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:5px 12px 5px 5px;font-size:13px;color:var(--ink)}
.chip b{background:var(--teal);color:#fff;font-weight:600;font-size:11.5px;border-radius:999px;padding:3px 9px}.chip i{font-style:normal;color:var(--muted);font-size:12px;border-left:1px solid var(--line);padding-left:8px}
.vg{margin-top:44px}.vg h3{font-size:24px}.small{font-size:14px;margin:6px 0 0}
.vids{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:22px;margin-top:20px}
.vc{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;transition:transform .2s,box-shadow .2s}
.vc:hover,.vc:focus-visible{transform:translateY(-3px);box-shadow:0 14px 30px #14213d1f;border-color:var(--teal)}
.th{position:relative;display:block;aspect-ratio:16/9}.th>svg{width:100%;height:100%;display:block}
.play{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;opacity:.88;transition:.2s}.play svg{width:24px;margin-left:3px}.vc:hover .play{background:var(--teal);opacity:1;transform:scale(1.06)}
.lock{position:absolute;right:10px;top:10px;font-size:11px;font-weight:600;background:#fffdf9e6;border:1px solid var(--line);border-radius:999px;padding:3px 9px;color:var(--ink)}
.vt{padding:14px 16px 16px;display:flex;flex-direction:column;gap:4px}.vt strong{font-family:Fraunces,serif;font-size:19px;font-weight:700}.vt span{color:var(--muted);font-size:14px;line-height:1.45}
dialog.lb{border:0;padding:0;border-radius:16px;width:min(960px,94vw);background:var(--ink);color:#fff}dialog.lb::backdrop{background:#0b1222cc}
.lb .bar{display:flex;align-items:center;gap:12px;padding:12px 16px}.lb .bar strong{flex:1;font-size:15px}.lb .bar a{color:#fff;font-size:14px}.lb .bar button{all:unset;cursor:pointer;font-size:24px;line-height:1;padding:2px 8px}
.lb .frame{aspect-ratio:16/9;background:#000}.lb iframe{width:100%;height:100%;border:0;display:block}.lb p{margin:0;padding:10px 16px 14px;font-size:13px;color:#b9c1d6}
.phil{display:grid;grid-template-columns:repeat(auto-fit,minmax(460px,1fr));gap:20px;margin-top:28px}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:26px}.card h3{font-size:21px;margin-bottom:10px}.card p{margin:0 0 12px;font-size:15px}
.sand{background:var(--sand)}
.cluster{background:#fff;border:1px solid var(--line);border-radius:20px;padding:30px;margin-top:26px}
.cl-head{display:flex;gap:20px;align-items:flex-start}.cl-head>div{flex:1}.cl-num{font-family:Fraunces,serif;font-size:42px;color:var(--gold);line-height:1}
.cl-head h3{font-size:25px}.units{margin:6px 0 0;color:var(--muted);font-size:14px}
ul.ev{list-style:none;padding:0;margin:22px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px}
ul.ev li{display:flex;justify-content:space-between;gap:12px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:12px 14px}
ul.ev strong{display:block;font-size:15px;font-weight:600}ul.ev small{color:var(--muted);font-size:12.5px}ul.ev a{white-space:nowrap;font-weight:600;font-size:14px;text-decoration:none}
.fig{margin:24px 0 0;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff}.fig img{display:block;width:100%;height:auto}.fig figcaption{padding:12px 16px;font-size:14px;color:var(--muted);border-top:1px solid var(--line)}.fig figcaption strong{color:var(--ink)}
.refls{margin-top:18px}details.refl{border-top:1px solid var(--line);padding:12px 0}details.refl summary{cursor:pointer;font-weight:600;color:var(--teal)}details.refl p{font-size:15px;margin:10px 0 0;max-width:820px}
.res{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-top:28px}.res a{text-decoration:none;color:inherit}.res .card:hover{border-color:var(--teal)}
footer{background:var(--ink);color:#b9c1d6;padding:40px 0 140px;font-size:14px}footer a{color:#fff}
@media(max-width:640px){.phil{grid-template-columns:1fr}.cl-head{flex-wrap:wrap}.notice{margin:16px}}
</style></head><body>
<nav><div class="wrap"><span class="brand">O. Dawoud · TAE40122</span><a href="#about">About</a><a href="#philosophy">Philosophy</a><a href="#clusters">Clusters</a><a href="#teaching">Session recordings</a><a href="#resources">Resources</a></div></nav>
<header class="hero"><div class="wrap">
<p class="eyebrow">Certificate IV in Training and Assessment · Box Hill Institute · 2026</p>
<h1>Osama Dawoud: Professional e-Portfolio</h1>
<p class="lead">Evidence, recordings and reflections from my year completing TAE40122, from designing a training package to delivering and assessing project management training face to face, in the workplace and online.</p>
<a class="btn" href="${U.root}" target="_blank" rel="noopener">Open the full portfolio folder ↗</a>
<a class="btn ghost" href="${U.pdf}" target="_blank" rel="noopener" style="margin-left:10px">Portfolio document: PDF ↗</a>
<a class="btn ghost" href="https://studentbhtafeedu-my.sharepoint.com/:w:/g/personal/s10186097_student_bhtafe_edu_au/IQBROaJq_1zjSYiwr_MbRT82AT_5bPnUPcZnzFbNNGSMHbY" target="_blank" rel="noopener" style="margin-left:10px">Word ↗</a>
<p class="upd">Portfolio document last updated 19 December 2026</p>
<div class="stats"><div><b>12</b><span>units of competency</span></div><div><b>5 + 2</b><span>clusters and stand-alone units</span></div><div><b>93</b><span>submitted evidence files</span></div><div><b>9</b><span>recorded sessions</span></div><div><b>110+</b><span>course resources organised</span></div></div>
</div></header>


<section class="block" id="about"><div class="wrap intro">
<div><p class="eyebrow">Introduction</p><h2>About me and this portfolio</h2></div>
<div class="intro-body">
<p>I am a civil engineer and project manager, and I lead the Master of Project Management at CQUniversity as Head of Course. I hold a PhD in Engineering from the University of Cambridge and the PMP, PMI-ACP and PMI-CPMAI certifications, and my industry work has included humanitarian projects, digital transformation and the set-up of digital asset management systems. In 2026 I completed the TAE40122 Certificate IV in Training and Assessment with Box Hill Institute, so that my teaching of project management is grounded in the competency-based methods and standards of the VET sector.</p>
<p>During the year I designed training for units from BSB40920 Certificate IV in Project Management Practice, delivered sessions face to face, one to one in a workplace and online on Microsoft Teams, assessed candidates including through recognition of prior learning, and took part in assessment validation.</p>
<p>This portfolio is the Professional Portfolio task for Cluster 1 (TAEPDD401 and BSBPEF301). Its purpose is to show how I developed as a VET practitioner across the whole qualification, by bringing together the evidence I submitted and my reflections on it. It is arranged in four parts: my VET Trainer Philosophy; the clusters and stand-alone units, each with its evidence and reflections; recordings of my sessions; and a library of course resources and teaching materials I created.</p>
</div></div></section>

<section class="block sand" id="philosophy"><div class="wrap">
<p class="eyebrow">Cluster 1 reflection</p><h2>My VET Trainer Philosophy</h2>
<div class="phil">${d.phil.map(r => `<div class="card"><h3>${esc(r.q.replace(/^\d\.\d /, ''))}</h3>${r.a.map(x => `<p>${esc(x)}</p>`).join('')}</div>`).join('')}</div>
</div></section>

<section class="block" id="clusters"><div class="wrap">
<p class="eyebrow">Evidence and reflection</p><h2>Clusters and units</h2>
<p class="muted">TAE40122 has 12 units of competency, 6 core and 6 elective. My program delivered them as five clusters of two units each and two stand-alone units. Each card links to the final files I submitted on StudentWeb, filed by assessment task. Open a reflection to read it.</p>
<div class="cl-layout">${sideNav}<div class="cl-main">${sections}</div></div>
</div></section>

${videoSection.replace('class="block"', 'class="block sand"')}

<section class="block" id="resources"><div class="wrap">
<p class="eyebrow">Library</p><h2>Course resources and my teaching artefacts</h2>
<div class="res">
<a class="card" href="${U.mary}" target="_blank" rel="noopener"><h3>Course resources ↗</h3><p>Guides, templates, policies and activities shared by my trainer during the year, sorted by cluster.</p></a>
<a class="card" href="${U.art}" target="_blank" rel="noopener"><h3>My teaching artefacts ↗</h3><p>Content I created during the course, including the VET Landscape activity, the Scavenger Hunt and my work skill session slides and delivery packs.</p></a>
<a class="card" href="${U.art531}" target="_blank" rel="noopener"><h3>BSBPMG531 unit materials ↗</h3><p>Session slides, assessment tools, templates and completed samples for my online unit.</p></a>
<a class="card" href="${U.rec}" target="_blank" rel="noopener"><h3>Recordings folder ↗</h3><p>All nine session recordings in one folder.</p></a>
</div></div></section>
<footer><div class="wrap">Osama Dawoud · Student s10186097 · TAE40122 Certificate IV in Training and Assessment, Box Hill Institute, 2026. Evidence links and recordings require a Box Hill Institute account.</div></footer>
<div class="toast" id="access" role="region" aria-label="Access notice"><p><strong>About access.</strong> This page is public; however, the evidence and recordings are stored in the Box Hill Institute OneDrive and Teams, and a Box Hill sign-in is required to open them. They have been kept within the institute because the names, work and images of the learners who took part in the sessions are contained in them.</p><button id="accessx" aria-label="Close access notice">×</button></div>
<dialog class="lb" id="lb"><div class="bar"><strong id="lbt"></strong><a id="lbo" href="#" target="_blank" rel="noopener">Open in OneDrive ↗</a><button id="lbx" aria-label="Close">×</button></div><div class="frame"><iframe id="lbf" title="Session recording" allow="autoplay; fullscreen" allowfullscreen></iframe></div><p>Sign in with your Box Hill Institute account to watch. If the player does not load, your browser may be blocking sign-in inside the page: use "Open in OneDrive".</p></dialog>
<script>
const links=[...document.querySelectorAll('.side a[data-id]')];
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('on',l.dataset.id===e.target.id));}});},{rootMargin:'-30% 0px -60% 0px'});
document.querySelectorAll('.cluster').forEach(c=>io.observe(c));
const ac=document.getElementById('access');try{if(sessionStorage.getItem('accessClosed'))ac.hidden=true;}catch(e){}
document.getElementById('accessx').onclick=()=>{ac.hidden=true;try{sessionStorage.setItem('accessClosed','1');}catch(e){}};
const lb=document.getElementById('lb'),f=document.getElementById('lbf');
document.querySelectorAll('.vc').forEach(b=>b.addEventListener('click',()=>{document.getElementById('lbt').textContent=b.dataset.title;document.getElementById('lbo').href=b.dataset.link;f.src=b.dataset.embed;if(lb.showModal)lb.showModal();else window.open(b.dataset.link,'_blank');}));
const close=()=>{lb.close();f.src='about:blank';};document.getElementById('lbx').onclick=close;lb.addEventListener('click',e=>{if(e.target===lb)close();});lb.addEventListener('cancel',()=>{f.src='about:blank';});
</script>
</body></html>`;
fs.writeFileSync(__dirname + '/index.html', html);
console.log('written', html.length);
