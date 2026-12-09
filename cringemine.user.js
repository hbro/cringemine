// ==UserScript==
// @name         Cringemine
// @namespace    https://github.com/hbro/cringemine
// @version      0.2.0
// @description  Cringemine: a gloriously ugly 1990s homepage theme for Redmine 6, with a normal and a Christmas variant. Add your Redmine's address as a user match in your userscript manager. Alt+Shift+9 toggles the theme, Alt+Shift+0 cycles the variant.
// @author       hbro
// @license      MIT
// @homepageURL  https://github.com/hbro/cringemine
// @supportURL   https://github.com/hbro/cringemine/issues
// @updateURL    https://github.com/hbro/cringemine/raw/main/cringemine.user.js
// @downloadURL  https://github.com/hbro/cringemine/raw/main/cringemine.user.js
// @match        https://redmine.example/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  var KEY = 'cringemine';
  var HITS = 'cringemine-hits';
  var root = document.documentElement;

  function enabled() { return localStorage.getItem(KEY) !== 'off'; }
  function setEnabled(on) {
    if (on) localStorage.removeItem(KEY); else localStorage.setItem(KEY, 'off');
    root.classList.toggle('cringemine', on);
    var b = document.getElementById('cringemine-toggle');
    if (b) b.textContent = on ? '📟 Back to 2026' : '🕹️ Back to 1997';
  }
  root.classList.toggle('cringemine', enabled());

  // Inline images only: nothing is loaded from other hosts.
  function svg(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; }
  var STARS = svg('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">' +
    '<rect width="64" height="64" fill="#00ffff"/>' +
    '<text x="4" y="18" font-size="14" fill="#ff00ff">★</text>' +
    '<text x="36" y="50" font-size="12" fill="#0000ff">✦</text>' +
    '<text x="40" y="16" font-size="9" fill="#ffff00">★</text>' +
    '<text x="10" y="56" font-size="8" fill="#ff0000">✶</text></svg>');
  var MISSING = svg('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16">' +
    '<rect x=".5" y=".5" width="15" height="15" fill="#fff" stroke="#808080"/>' +
    '<path d="M4 4l8 8M12 4l-8 8" stroke="#f00" stroke-width="2"/></svg>');

  var TREE_CURSOR = svg('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><text x="0" y="20" font-size="20">🎄</text></svg>');

  // Variants: "normal" or "christmas"; "auto" (default) picks christmas in December.
  var VARIANT = KEY + '-variant';
  var VARIANTS = ['auto', 'normal', 'christmas'];
  var VARIANT_LABELS = { auto: '🗓️ Variant: auto', normal: '🕹️ Variant: normal', christmas: '🎄 Variant: Christmas' };
  function variant() {
    var v = localStorage.getItem(VARIANT);
    return VARIANTS.indexOf(v) > 0 ? v : 'auto';
  }
  function isXmas() {
    var v = variant();
    return v === 'christmas' || (v === 'auto' && new Date().getMonth() === 11);
  }
  root.classList.toggle('gm-xmas', isXmas());

  var CSS = `
@keyframes gm-blink { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
@keyframes gm-siren { 0%, 49% { color: #f00; text-shadow: 0 0 8px #f00 } 50%, 100% { color: #00f; text-shadow: 0 0 8px #00f } }
@keyframes gm-rainbow { from { filter: hue-rotate(0deg) } to { filter: hue-rotate(360deg) } }
@keyframes gm-wiggle { 0%, 100% { transform: rotate(-4deg) } 50% { transform: rotate(4deg) } }

html.cringemine body {
  background: #00ffff ${STARS} repeat !important;
  font-family: "Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive !important;
  font-size: 14px !important;
  color: #000 !important;
}
html.cringemine #wrapper { max-width: 1100px; margin: 8px auto; background: #c0c0c0; border: 6px ridge #ff00ff; }
html.cringemine a, html.cringemine a:link { color: #0000ee !important; text-decoration: underline !important; }
html.cringemine a:visited { color: #551a8b !important; }
html.cringemine a:hover { color: #ff0000 !important; background: #ffff00 !important; cursor: crosshair; }

/* Top bar: a terminal from the mainframe room */
html.cringemine #top-menu { background: #000080 !important; color: #fff !important; font-family: "Courier New", monospace !important; border-bottom: 3px outset #c0c0c0; }
html.cringemine #top-menu a { color: #ffff00 !important; }
html.cringemine #top-menu #loggedas::before { content: "👾 "; }

/* Header: rainbow, sirens, Times */
html.cringemine #header {
  background: linear-gradient(90deg, #f00, #ff8000, #ff0, #0f0, #00f, #8000ff) !important;
  border-top: 4px ridge #fff; border-bottom: 4px ridge #fff;
  color: #000 !important;
}
html.cringemine #header h1 {
  display: flex !important; align-items: center; flex-direction: row !important; flex-wrap: nowrap !important; white-space: nowrap;
  font-family: "Times New Roman", Times, serif !important; font-weight: bold !important; font-size: 32px !important;
  color: #fff !important; text-shadow: 2px 2px 0 #000, -1px -1px 0 #000, 4px 4px 0 #ff00ff;
}
html.cringemine #header h1 a { color: #fff !important; background: transparent !important; }
html.cringemine #header h1 > * { flex: 0 1 auto !important; width: auto !important; }
html.cringemine #header h1::before, html.cringemine #header h1::after { content: "🚨"; display: inline-block; margin: 0 8px; animation: gm-siren .6s infinite; }
html.cringemine #quick-search { color: #000 !important; }
html.cringemine #quick-search label, html.cringemine #quick-search a { color: #000 !important; font-weight: bold; }

/* Main menu: the lime green nav bar */
html.cringemine #main-menu { background: #00ff00 !important; border-top: 3px ridge #008000; }
html.cringemine #main-menu ul li a {
  font-family: "Times New Roman", serif !important; font-size: 15px !important; font-weight: bold;
  color: #0000ff !important; background: #c0c0c0 !important;
  border: 3px outset #fff !important; border-radius: 0 !important; margin: 3px 2px !important; padding: 2px 8px !important;
}
html.cringemine #main-menu ul li a.selected { color: #f00 !important; border-style: inset !important; background: #ffff00 !important; }
html.cringemine #main-menu ul li a.selected::before { content: "➤ "; }

/* Police tape and ticker injected under the header */
html.cringemine .gm-tape {
  display: block; padding: 3px 0; overflow: hidden; white-space: nowrap;
  font: 900 13px "Arial Black", Arial, sans-serif; letter-spacing: 2px; color: #000;
  background: repeating-linear-gradient(135deg, #ffeb00 0 24px, #000 24px 30px);
  border-top: 2px solid #000; border-bottom: 2px solid #000;
}
html.cringemine .gm-tape span { background: #ffeb00; padding: 0 6px; }
html.cringemine .gm-ticker { display: block; background: #000; color: #f00; font: bold 14px "Courier New", monospace; border: 3px inset #808080; }

/* Sidebar: a cheap frameset imitation */
html.cringemine #sidebar { background: #008080 !important; color: #fff !important; border: 5px ridge #ffff00 !important; padding: 6px !important; }
html.cringemine #sidebar h3 { font-family: "Times New Roman", serif !important; color: #ffff00 !important; text-decoration: underline; }
html.cringemine #sidebar a { color: #fff !important; }
html.cringemine #sidebar a:hover { color: #f00 !important; }

/* Content: white page, thick ridge */
html.cringemine #content { background: #fff !important; border: 4px ridge #808080 !important; }
html.cringemine #content h2 {
  font-family: "Times New Roman", serif !important; font-size: 28px !important; font-style: italic;
  background: linear-gradient(90deg, #f00, #f0f, #00f, #0a0) !important; -webkit-background-clip: text !important; background-clip: text !important;
  color: transparent !important; animation: gm-rainbow 4s linear infinite;
}
html.cringemine #content h3 { color: #f00 !important; font-family: "Comic Sans MS", cursive !important; }
html.cringemine hr { height: 6px !important; border: 0 !important; background: linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f) !important; }

html.cringemine .gm-construction {
  display: flex; align-items: center; gap: 12px; margin: 0 0 10px; padding: 6px 10px;
  border: 4px ridge #000; background: repeating-linear-gradient(135deg, #ff0 0 12px, #000 12px 24px);
}
html.cringemine .gm-construction b {
  background: #ff0; color: #f00; padding: 2px 10px; border: 2px solid #000;
  font: 900 16px "Arial Black", Arial, sans-serif; animation: gm-blink 1s steps(1) infinite;
}

/* Tables: borders on everything, rows in clashing colours */
html.cringemine table.list { border: 3px outset #c0c0c0 !important; border-collapse: separate !important; border-spacing: 2px !important; background: #c0c0c0 !important; }
html.cringemine table.list th { background: #000080 !important; color: #fff !important; font-family: "Times New Roman", serif !important; border: 2px outset #fff !important; }
html.cringemine table.list th a { color: #ffff00 !important; }
html.cringemine table.list td { border: 1px inset #808080 !important; }
html.cringemine table.list tr.odd, html.cringemine table.list tr.odd td { background: #ffff99 !important; }
html.cringemine table.list tr.even, html.cringemine table.list tr.even td { background: #ccffff !important; }
html.cringemine table.list tbody tr:hover td { background: #ff99ff !important; }
html.cringemine table.list tr.closed td { color: #808080 !important; text-decoration: line-through; }
html.cringemine table.list tr.context-menu-selection td { background: #ff00ff !important; color: #fff !important; }
html.cringemine table.list tr.priority-highest td.priority, html.cringemine table.list tr.priority-5 td.priority { color: #f00 !important; font-weight: bold; animation: gm-blink 1s steps(1) infinite; }

/* Issue page */
html.cringemine div.issue { background: #ffffcc !important; border: 4px double #f00 !important; }
html.cringemine div.issue .subject h3 { font-family: "Times New Roman", serif !important; font-size: 22px !important; color: #000080 !important; }
html.cringemine div.issue .attributes .label, html.cringemine div.issue .attribute .label { color: #800080 !important; font-weight: bold; }

/* Journals: it's a guestbook now */
html.cringemine #history h3::after { content: "  ✎ Sign my guestbook!"; color: #800080; font-size: 13px; }
html.cringemine #history .journal { border: 3px dashed #800080 !important; background: #fff0ff !important; margin: 8px 0 !important; padding: 4px !important; }
html.cringemine #history .journal h4, html.cringemine #history .journal .journal-header { background: #800080 !important; color: #fff !important; font-family: "Times New Roman", serif !important; }
html.cringemine #history .journal h4 a, html.cringemine #history .journal .journal-header a { color: #ffff00 !important; }

/* Boxes, forms, buttons: Windows 95 */
html.cringemine .box, html.cringemine fieldset { background: #ffff00 !important; border: 4px ridge #ff0000 !important; }
html.cringemine .tabular label { color: #000080 !important; font-weight: bold; }
html.cringemine input[type=text], html.cringemine input[type=password], html.cringemine input[type=search], html.cringemine input[type=email],
html.cringemine input[type=number], html.cringemine input[type=date], html.cringemine select, html.cringemine textarea {
  background: #fff !important; color: #000 !important; border: 2px inset #808080 !important; border-radius: 0 !important;
  font-family: "Courier New", monospace !important; box-shadow: none !important;
}
html.cringemine input[type=submit], html.cringemine input[type=button], html.cringemine button, html.cringemine .button {
  background: #c0c0c0 !important; color: #000 !important; border: 3px outset #fff !important; border-radius: 0 !important;
  font-family: Arial, sans-serif !important; font-weight: bold !important; box-shadow: none !important;
}
html.cringemine input[type=submit]:active, html.cringemine button:active { border-style: inset !important; }

/* Flash messages: BLINK */
html.cringemine .flash, html.cringemine #errorExplanation {
  border: 4px ridge #f00 !important; background: #ffff00 !important; color: #f00 !important;
  font: bold 16px "Arial Black", Arial, sans-serif !important; border-radius: 0 !important;
}
html.cringemine .flash::before, html.cringemine #errorExplanation::before { content: "⚠️ ATTENTION !!! ⚠️ "; animation: gm-blink 1s steps(1) infinite; }

/* Tabs, pagination, misc */
html.cringemine .tabs ul li a { background: #c0c0c0 !important; border: 2px outset #fff !important; border-radius: 0 !important; }
html.cringemine .tabs ul li a.selected { background: #fff !important; border-style: inset !important; color: #f00 !important; }
html.cringemine .pagination a, html.cringemine .pagination span { border: 2px outset #c0c0c0 !important; background: #ff0 !important; border-radius: 0 !important; }
html.cringemine .pagination .current { background: #f00 !important; color: #fff !important; border-style: inset !important; }
html.cringemine .wiki pre, html.cringemine pre, html.cringemine code { background: #000 !important; color: #0f0 !important; font-family: "Courier New", monospace !important; border: 3px inset #808080 !important; }
html.cringemine .avatar, html.cringemine .gravatar { border: 3px ridge #ff0 !important; border-radius: 0 !important; }
html.cringemine #context-menu ul, html.cringemine .drdn-content, html.cringemine .ui-dialog, html.cringemine .ui-datepicker { background: #c0c0c0 !important; border: 3px outset #fff !important; border-radius: 0 !important; box-shadow: 4px 4px 0 #000 !important; }
html.cringemine .ui-dialog .ui-dialog-titlebar { background: linear-gradient(90deg, #000080, #1084d0) !important; color: #fff !important; border-radius: 0 !important; }
html.cringemine img[src=""], html.cringemine img:not([src]) { content: ${MISSING}; }

/* Sidebar/footer gadgets */
html.cringemine .gm-gadget { margin: 10px 0; padding: 6px; text-align: center; font-family: "Times New Roman", serif; }
html.cringemine .gm-counter { background: #000; border: 3px inset #808080; color: #0f0; font: bold 20px "Courier New", monospace; letter-spacing: 3px; padding: 2px 6px; display: inline-block; }
html.cringemine .gm-corner { background: #ff0; color: #900; border: 3px ridge #f00; }
html.cringemine .gm-award { background: #800080; color: #fff; border: 3px outset #ff0; }
html.cringemine .gm-award .gm-trophy { font-size: 28px; display: inline-block; animation: gm-wiggle 1s ease-in-out infinite; }
html.cringemine .gm-status { background: #00ff00; color: #003900; border: 3px ridge #008000; }
html.cringemine #footer { background: #000080 !important; color: #fff !important; font-family: "Times New Roman", serif !important; text-align: center; border-top: 4px ridge #c0c0c0; }
html.cringemine #footer a { color: #ffff00 !important; }
html.cringemine .gm-footer { margin-top: 6px; line-height: 1.8; }
html.cringemine .gm-footer .gm-blink { animation: gm-blink 1s steps(1) infinite; color: #f00; background: #ff0; padding: 0 4px; }

/* ---------- Christmas: maximum tack ---------- */
@keyframes gm-fall { from { transform: translateY(-5vh) rotate(0deg) } to { transform: translateY(105vh) rotate(360deg) } }
@keyframes gm-sway { 0%, 100% { margin-left: 0 } 50% { margin-left: 30px } }
@keyframes gm-lights { 0% { filter: hue-rotate(0deg) } 33% { filter: hue-rotate(120deg) } 66% { filter: hue-rotate(240deg) } }
@keyframes gm-star { 0%, 100% { transform: scale(1); text-shadow: 0 0 4px #ff0 } 50% { transform: scale(1.3); text-shadow: 0 0 14px #ff0 } }

html.cringemine.gm-xmas body { cursor: ${TREE_CURSOR} 12 12, auto; }

/* String lights along the top of the header */
html.cringemine.gm-xmas #header { position: relative; padding-top: 18px !important; }
html.cringemine.gm-xmas #header::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 18px; pointer-events: none;
  background:
    radial-gradient(ellipse 5px 7px at 10px 11px, #f00 90%, transparent) 0 0 / 60px 18px repeat-x,
    radial-gradient(ellipse 5px 7px at 30px 11px, #0f0 90%, transparent) 0 0 / 60px 18px repeat-x,
    radial-gradient(ellipse 5px 7px at 50px 11px, #00f 90%, transparent) 0 0 / 60px 18px repeat-x,
    linear-gradient(#063 0 0) 0 3px / 100% 2px no-repeat;
  animation: gm-lights 1.2s steps(1) infinite;
}

/* Tinsel around the content */
html.cringemine.gm-xmas #content {
  border: 8px solid transparent !important;
  border-image: repeating-linear-gradient(45deg, #ffd700 0 5px, #e0e0e0 5px 10px, #f00 10px 15px, #0a0 15px 20px) 8 !important;
}
/* Snow on the sidebar roof */
html.cringemine.gm-xmas #sidebar { position: relative; margin-top: 14px; }
html.cringemine.gm-xmas #sidebar::before {
  content: ""; position: absolute; left: -6px; right: -6px; top: -16px; height: 18px; pointer-events: none;
  background: radial-gradient(circle at 12px 18px, #fff 11px, transparent 12px) 0 0 / 22px 18px repeat-x;
  filter: drop-shadow(0 -1px 0 #bcd);
}

html.cringemine .gm-garland { display: block; overflow: hidden; white-space: nowrap; background: #063; border-top: 2px solid #ffd700; border-bottom: 2px solid #ffd700; font-size: 16px; letter-spacing: 6px; line-height: 22px; }
html.cringemine .gm-snow { position: fixed; inset: 0; pointer-events: none; z-index: 99998; overflow: hidden; }
html.cringemine .gm-snow span { position: absolute; top: -5vh; color: #fff; text-shadow: 0 0 2px #00f; animation: gm-fall linear infinite, gm-sway 3s ease-in-out infinite; }
html.cringemine .gm-tree { background: #063; color: #fff; border: 3px ridge #f00; cursor: pointer; }
html.cringemine .gm-tree .gm-tree-star { display: inline-block; font-size: 22px; animation: gm-star 1s ease-in-out infinite; }
html.cringemine .gm-tree .gm-tree-tree { display: block; font-size: 44px; line-height: 1; animation: gm-wiggle 1.5s ease-in-out infinite; }
html.cringemine .gm-tree .gm-days { background: #f00; color: #fff; font: bold 18px "Courier New", monospace; padding: 0 6px; border: 2px inset #800; }
html.cringemine #footer .gm-secret { color: #000080 !important; font-size: 11px; }
html.cringemine .gm-secret::selection { color: #f00; background: #ff0; }
html:not(.gm-xmas) .gm-xmas-only { display: none !important; }
html.cringemine.gm-xmas p.nodata::after { content: " — snow results. Have you tried looking under the tree?"; }
html.cringemine.gm-xmas #history h3::after { content: "  ✎ Sign my guestbook! (Comments are like presents: best when wrapped up)"; }

#cringemine-toggle {
  position: fixed; right: 8px; bottom: 8px; z-index: 99999; padding: 3px 8px; cursor: pointer;
  background: #c0c0c0; color: #000; border: 3px outset #fff; font: bold 12px Arial, sans-serif;
}
#cringemine-variant { position: fixed; right: 150px; bottom: 8px; z-index: 99999; padding: 3px 8px; cursor: pointer; background: #c0c0c0; color: #000; border: 3px outset #fff; font: bold 12px Arial, sans-serif; }
html:not(.cringemine) .gm-extra { display: none !important; }

@media (prefers-reduced-motion: reduce) {
  html.cringemine *, html.cringemine *::before, html.cringemine *::after { animation: none !important; }
  html.cringemine .gm-snow { display: none !important; }
}
`;

  var style = document.createElement('style');
  style.id = 'cringemine';
  style.textContent = CSS;
  root.append(style);

  // Same trick as neomine: sit right after Redmine's application.css, where a real theme would load.
  function place() {
    var app = document.querySelector('link[rel="stylesheet"][href*="/application"]');
    if (app) { if (app.nextElementSibling !== style) app.after(style); }
    else if (document.head && style.parentNode !== document.head) document.head.append(style);
  }
  var observer = new MutationObserver(place);
  observer.observe(root, { childList: true, subtree: true });

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    e.className = 'gm-extra ' + (cls || '');
    if (html) e.innerHTML = html;
    return e;
  }

  function hits() {
    var n = (parseInt(localStorage.getItem(HITS), 10) || 0) + 1;
    localStorage.setItem(HITS, String(n));
    return String(4711 + n).padStart(6, '0');
  }

  var TICKER = [
    'WELCOME TO MY ISSUE TRACKER !!!',
    'NOW WITH 100% MORE TICKETS',
    'ALL KNOWN BUGS HAVE BEEN MIGRATED, UNKNOWN BUGS FOLLOW IN PHASE 2',
    'SPRINT ENDS FRIDAY (WHICH FRIDAY IS NOT SPECIFIED)',
    'PLEASE SIGN MY GUESTBOOK'
  ].join(' +++ ');

  // ---------- Christmas puns, hidden all over the place ----------
  var PUNS = [
    'Yule love this tracker.',
    'Our backlog is snow joke.',
    'I\'m dreaming of a green build.',
    'Deck the halls with merge conflicts, fa-la-la-la-la, la-la-la-NO.',
    'Have yourself a merry little sprint.',
    'Rudolph the red-flagged ticket had a very shiny bug.',
    'Jingle all the way to prod (on a Friday).',
    'Let it go-live, let it go-live!',
    'Oh come, all ye fixful.',
    'Silent night, holy night, all is calm, all is green (CI).',
    'Elf-service portal: please take a number.',
    'Fleece Navidad! 🐑',
    'Sleigh my bugs, they\'re all I\'ve got.',
    'Ice ice baby: this sprint is frozen.',
    'What do you call Santa\'s helpers? Subordinate Clauses.',
    'Why was the snowman looking through the carrots? He was picking his nose.',
    'Wrapping paper trail: see the audit log.',
    'Tree-age: we sort issues by pine-ority.',
    'Mistle-toe-do list: everything is due on the 24th.',
    'Not all heroes wear capes. Some wear tinsel.'
  ];
  function pun() { return PUNS[Math.floor(Math.random() * PUNS.length)]; }

  var MENU_PUNS = {
    overview: 'Over-view the river and through the woods…',
    activity: 'He sees you when you\'re committing.',
    roadmap: 'Route planned by Rudolph. Nose included.',
    issues: 'Naughty list',
    'new-issue-sub': 'Write a letter to Santa',
    'new-object': 'Write a letter to Santa',
    news: 'Hark! The herald angels post',
    documents: 'Scrolls of Christmas past',
    wiki: 'Elf-help books',
    boards: 'The North Pole message board',
    files: 'Presents (unwrapped)',
    repository: 'Santa\'s workshop (git-ft wrapping)',
    settings: 'Thermostat at the North Pole: do not touch',
    'time-entries': 'Time flies like a reindeer',
    gantt: 'Sleigh route timeline',
    calendar: 'Advent calendar (no chocolate, sorry)'
  };

  var STATUS_PUNS = {
    new: 'Fresh as fallen snow', nieuw: 'Fresh as fallen snow',
    'in progress': 'The elves are on it', 'in behandeling': 'The elves are on it',
    resolved: 'Wrapped and under the tree', opgelost: 'Wrapped and under the tree',
    feedback: 'Waiting for a reply from the North Pole',
    closed: 'Claus-ed', gesloten: 'Claus-ed',
    rejected: 'Lump of coal', afgewezen: 'Lump of coal',
    'ready for user testing': 'Santa is checking it twice'
  };
  var PRIORITY_PUNS = {
    low: 'Stocking filler', laag: 'Stocking filler',
    normal: 'Ho-ho-hum', normaal: 'Ho-ho-hum',
    high: 'Sleigh it now', hoog: 'Sleigh it now',
    urgent: 'Snow-stopper', dringend: 'Snow-stopper',
    immediate: 'Code red-nosed', onmiddellijk: 'Code red-nosed'
  };

  function daysToXmas() {
    var now = new Date();
    var xmas = new Date(now.getFullYear(), 11, 25);
    if (now.getMonth() === 11 && now.getDate() > 25) xmas.setFullYear(xmas.getFullYear() + 1);
    return Math.ceil((xmas - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  }

  // Pun tooltips only go on elements without a title of their own, and are taken off again in the normal variant.
  var punTitles = [];
  function titleAll(selector, fn) {
    document.querySelectorAll(selector).forEach(function (e) {
      var t = fn(e);
      if (t && !e.title) punTitles.push([e, t]);
    });
  }

  var xmasBuilt = false;
  function xmas() {
    xmasBuilt = true;
    var header = document.getElementById('header');
    var footer = document.getElementById('footer');

    // Garland and snow
    if (header) {
      header.after(el('div', 'gm-garland gm-xmas-only', Array(40).join('🎄🎁🔔⭐🍬🦌')));
    }
    var snow = el('div', 'gm-snow gm-xmas-only');
    snow.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 30; i++) {
      var f = document.createElement('span');
      f.textContent = '❄❅❆*'[i % 4];
      f.style.left = (Math.random() * 100) + 'vw';
      f.style.fontSize = (10 + Math.random() * 16) + 'px';
      f.style.animationDuration = (7 + Math.random() * 9) + 's, ' + (2 + Math.random() * 3) + 's';
      f.style.animationDelay = (-Math.random() * 15) + 's, 0s';
      snow.append(f);
    }
    document.body.append(snow);

    // Tree gadget with countdown; clicking it gets you a pun in a genuine alert() box
    var d = daysToXmas();
    var tree = el('div', 'gm-gadget gm-tree gm-xmas-only',
      '<span class="gm-tree-star">⭐</span><span class="gm-tree-tree">🎄</span>' +
      (d === 0 ? '<b>IT\'S CHRISTMAS !!!</b><br>Close your laptop. Yes, you.'
               : '<span class="gm-days">' + d + '</span><br><b>DAYS UNTIL XMAS !!!</b><br><small>(that\'s ' + Math.round(d * 5 / 7) + ' working days, ' + Math.round(d * 5 / 7 * 0.6) + ' after meetings)</small>') +
      '<br><small>Click me for a cracker joke</small>');
    tree.title = 'Oh Christmas tree, oh Christmas tree, how lovely are your branches (git branch -a)';
    tree.addEventListener('click', function () { alert('🎄 ' + pun() + ' 🎄'); });
    var gadgets = document.querySelector('.gm-gadgets');
    if (gadgets) gadgets.prepend(tree);

    // Tooltips: hover over things and suffer
    titleAll('#main-menu a', function (a) {
      for (var k in MENU_PUNS) if (a.classList.contains(k)) return MENU_PUNS[k];
      return pun();
    });
    titleAll('table.list td.status', function (td) { return STATUS_PUNS[td.textContent.trim().toLowerCase()] || pun(); });
    titleAll('table.list td.priority', function (td) { return PRIORITY_PUNS[td.textContent.trim().toLowerCase()] || pun(); });
    titleAll('table.list td.id a', function (a) { return 'Ticket ' + a.textContent.trim() + ' (not valid on the Polar Express)'; });
    titleAll('.avatar, .gravatar', function () { return 'Elf portrait'; });
    titleAll('#content h2', function () { return 'Merry Fixmas!'; });
    titleAll('.pagination .next a, .pagination a.next', function () { return 'Yule find more on the next page'; });
    titleAll('.pagination .previous a, .pagination a.previous', function () { return 'The Ghost of Pages Past'; });
    titleAll('.gm-counter', function () { return 'Every visitor counts. Santa counts them twice.'; });
    titleAll('.gm-trophy', function () { return 'Elf-awarded'; });

    // Invisible text in the footer: select it to read
    if (footer) {
      footer.append(el('div', 'gm-secret gm-xmas-only',
        'Psst. You found the secret elf. ' + pun() + ' Now type "hohoho" anywhere.'));
    }

    // For the people who open DevTools
    console.log('%c       ⭐\n      🎄🎄\n     🎄🎁🎄\n    🎄🎄🔔🎄\n   🎄🍬🎄🎄🎄\n        🪵\n%c' + pun() + '\nThis console has been elf-audited.',
      'font-size:16px;line-height:1.1', 'color:#c00;font:bold 14px "Comic Sans MS",cursive');

    // Secret word
    var typed = '';
    document.addEventListener('keydown', function (e) {
      if (!root.classList.contains('cringemine') || !root.classList.contains('gm-xmas') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
      typed = (typed + e.key).slice(-6).toLowerCase();
      if (typed === 'hohoho') { typed = ''; alert('🎅 HO HO HO !!!\n\n' + PUNS.join('\n')); }
    });
  }

  var XMAS_TICKER = ' 🎄 ' + PUNS.slice(0, 6).join(' +++ ').toUpperCase() + ' +++';

  // Switch between the normal and the Christmas variant without a reload.
  function applyVariant() {
    var on = isXmas();
    root.classList.toggle('gm-xmas', on);
    if (on && !xmasBuilt && document.body) xmas();
    punTitles.forEach(function (p) {
      if (on) p[0].title = p[1]; else p[0].removeAttribute('title');
    });
    var q = document.querySelector('#quick-search input[type=text], #q');
    if (q) {
      if (!('cmPlaceholder' in q.dataset)) q.dataset.cmPlaceholder = q.placeholder;
      q.placeholder = on ? 'Search… (Santa already knows)' : q.dataset.cmPlaceholder;
    }
    var m = document.querySelector('.gm-ticker marquee');
    if (m) m.textContent = '+++ ' + TICKER + ' +++' + (on ? XMAS_TICKER : '');
    var toggle = document.getElementById('cringemine-toggle');
    if (toggle) toggle.title = 'Toggle Cringemine (Alt+Shift+9)' + (on ? ' — don\'t be a Grinch' : '');
    var vb = document.getElementById('cringemine-variant');
    if (vb) {
      vb.textContent = VARIANT_LABELS[variant()];
      vb.title = 'Cycle variant: auto (Christmas in December) → normal → Christmas (Alt+Shift+0)';
    }
  }

  function cycleVariant() {
    var next = VARIANTS[(VARIANTS.indexOf(variant()) + 1) % VARIANTS.length];
    if (next === 'auto') localStorage.removeItem(VARIANT); else localStorage.setItem(VARIANT, next);
    applyVariant();
  }

  function extras() {
    if (document.getElementById('cringemine-toggle')) return;
    var header = document.getElementById('header');
    if (header) {
      var tape = el('div', 'gm-tape', '<span>' + Array(8).join('ISSUE TRACKER — DO NOT CROSS — WORK IN PROGRESS — ') + '</span>');
      var ticker = el('div', 'gm-ticker');
      var marquee = document.createElement('marquee');
      marquee.setAttribute('scrollamount', '6');
      marquee.textContent = '+++ ' + TICKER + ' +++';
      ticker.append(marquee);
      header.after(tape, ticker);
    }

    var content = document.getElementById('content');
    if (content) {
      content.prepend(el('div', 'gm-construction',
        '<span style="font-size:28px">🚧</span><b>UNDER CONSTRUCTION</b>' +
        '<b style="animation-delay:.5s">NEW! VERSION 1.0 FINAL_def_v7_USE_THIS_ONE(2).html</b>'));
    }

    var gadgets = el('div', 'gm-gadgets',
      '<div class="gm-gadget gm-status"><b>VISITOR COUNTER</b><br><span class="gm-counter">' + hits() + '</span><br><small>Your browser: detected !!!</small></div>' +
      '<div class="gm-gadget gm-corner"><b>WEBMASTER\'S CORNER</b><p>You\'ve got mail!<br>It\'s a meeting invite.</p>' +
      '<p>This tracker is Y2K ready.*<br><small>* The meeting about this is scheduled.</small></p></div>' +
      '<div class="gm-gadget gm-award"><b>OUR AWARDS</b><br><span class="gm-trophy">🏆</span><br>COOL TRACKER<br>OF THE YEAR<br>★ 1998 ★<br><small>(self-awarded)</small></div>');
    var sidebar = document.getElementById('sidebar');
    var footer = document.getElementById('footer');
    if (sidebar && sidebar.offsetParent !== null) sidebar.append(gadgets);

    if (footer) {
      footer.append(el('div', 'gm-footer',
        (sidebar && sidebar.contains(gadgets) ? '' : '<div class="gm-gadgets" style="display:flex;gap:10px;justify-content:center;color:#000">' + gadgets.innerHTML + '</div>') +
        'Best viewed with <b>Netscape Navigator 4.0</b> at <b>800×600</b> in 256 colors<br>' +
        '<a href="#">« prev</a> | <a href="#">🕸️ Redmine WebRing</a> | <a href="#">random</a> | <a href="#">next »</a><br>' +
        '<span class="gm-blink">NEW!</span> <a href="#history">✎ Sign my guestbook</a> | ' +
        '<a href="mailto:webmaster@example.net">📧 Mail the webmaster</a> | 💾 FREE DOWNLOAD !!!'));
    }

    var toggle = document.createElement('button');
    toggle.id = 'cringemine-toggle';
    toggle.type = 'button';
    toggle.title = 'Toggle Cringemine (Alt+Shift+9)';
    toggle.addEventListener('click', function () { setEnabled(!enabled()); });

    var vb = document.createElement('button');
    vb.id = 'cringemine-variant';
    vb.type = 'button';
    vb.className = 'gm-extra';
    vb.addEventListener('click', cycleVariant);

    document.body.append(vb, toggle);
    setEnabled(enabled());
    applyVariant();
  }

  document.addEventListener('keydown', function (e) {
    if (!e.altKey || !e.shiftKey) return;
    if (e.key === '9' || e.code === 'Digit9') setEnabled(!enabled());
    if ((e.key === '0' || e.code === 'Digit0') && enabled()) cycleVariant();
  });

  function ready() { observer.disconnect(); place(); extras(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
