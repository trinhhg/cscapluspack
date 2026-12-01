// Crisp inline SVG icon & country flag library (zero OS emoji font dependency)

const svgWrap = (inner, size = 16, cls = 'ico') =>
  `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

// Vector country & globe flags (20x14 viewBox -> sharp on Windows/macOS/Linux)
export const FLAGS = {
  VN: `<svg class="flag-ico" width="20" height="14" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#da251d"/><polygon points="15,4 16.76,9.42 22.46,9.42 17.85,12.77 19.61,18.19 15,14.84 10.39,18.19 12.15,12.77 7.54,9.42 13.24,9.42" fill="#ffeb00"/></svg>`,
  CN: `<svg class="flag-ico" width="20" height="14" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#de2910"/><polygon points="6,3.2 6.85,5.82 9.6,5.82 7.38,7.44 8.22,10.06 6,8.44 3.78,10.06 4.62,7.44 2.4,5.82 5.15,5.82" fill="#ffde00"/><circle cx="11.2" cy="3.2" r="0.85" fill="#ffde00"/><circle cx="12.7" cy="5.2" r="0.85" fill="#ffde00"/><circle cx="12.5" cy="7.8" r="0.85" fill="#ffde00"/><circle cx="10.8" cy="9.6" r="0.85" fill="#ffde00"/></svg>`,
  GB: `<svg class="flag-ico" width="20" height="14" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#012169"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="3.6"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="1.8"/><path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="5.2"/><path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3"/></svg>`,
  ZHVI: `<span class="flag-pair" aria-hidden="true"><svg class="flag-ico" width="18" height="13" viewBox="0 0 30 20"><rect width="30" height="20" rx="2" fill="#de2910"/><polygon points="6,3.2 6.85,5.82 9.6,5.82 7.38,7.44 8.22,10.06 6,8.44 3.78,10.06 4.62,7.44 2.4,5.82 5.15,5.82" fill="#ffde00"/><circle cx="11.4" cy="4.2" r="0.9" fill="#ffde00"/><circle cx="12.4" cy="7.2" r="0.9" fill="#ffde00"/></svg><svg class="flag-ico" width="18" height="13" viewBox="0 0 30 20"><rect width="30" height="20" rx="2" fill="#da251d"/><polygon points="15,4.2 16.7,9.4 22.1,9.4 17.7,12.6 19.4,17.8 15,14.6 10.6,17.8 12.3,12.6 7.9,9.4 13.3,9.4" fill="#ffeb00"/></svg></span>`
};

export const ICONS = {
  globe: (s = 16) => svgWrap('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>', s),
  home: (s = 16) => svgWrap('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>', s),
  folder: (s = 16) => svgWrap('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>', s),
  folderOpen: (s = 16) => svgWrap('<path d="M6 14l1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"/>', s),
  book: (s = 16) => svgWrap('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', s),
  formula: (s = 16) => svgWrap('<path d="M18 4H6l6 8-6 8h12"/>', s),
  handCalc: (s = 16) => svgWrap('<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="16" y2="18"/>', s),
  play: (s = 15) => svgWrap('<polygon points="6 3 20 12 6 21 6 3"/>', s),
  filePdf: (s = 15) => svgWrap('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/>', s),
  solution: (s = 15) => svgWrap('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>', s),
  cards: (s = 16) => svgWrap('<rect x="2" y="6" width="16" height="14" rx="2"/><path d="M6 6V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2"/>', s),
  keyboard: (s = 16) => svgWrap('<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="9" x2="6.01" y2="9"/><line x1="10" y1="9" x2="10.01" y2="9"/><line x1="14" y1="9" x2="14.01" y2="9"/><line x1="18" y1="9" x2="18.01" y2="9"/><line x1="7" y1="15" x2="17" y2="15"/>', s),
  clock: (s = 16) => svgWrap('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', s),
  sunMoon: (s = 16) => svgWrap('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/>', s),
  alert: (s = 16) => svgWrap('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>', s),
  star: (s = 15, filled = false) => `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  eye: (s = 14) => svgWrap('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>', s),
  eyeOff: (s = 14) => svgWrap('<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>', s),
  chevronRight: (s = 15) => svgWrap('<polyline points="9 18 15 12 9 6"/>', s),
  chevronDown: (s = 15) => svgWrap('<polyline points="6 9 12 15 18 9"/>', s),
  arrowRight: (s = 15) => svgWrap('<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>', s),
  download: (s = 15) => svgWrap('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', s),
  printer: (s = 15) => svgWrap('<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>', s),
  check: (s = 15) => svgWrap('<polyline points="20 6 9 17 4 12"/>', s),
  flag: (s = 14) => svgWrap('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>', s),
  repeat: (s = 15) => svgWrap('<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>', s),
  menu: (s = 18) => svgWrap('<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>', s),
  layers: (s = 16) => svgWrap('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>', s),
  image: (s = 16) => svgWrap('<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>', s),
  table: (s = 16) => svgWrap('<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>', s),
  close: (s = 16) => svgWrap('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', s),
  external: (s = 14) => svgWrap('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>', s),
  target: (s = 16) => svgWrap('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>', s),
};

export function clientIconsMap() {
  return {
    flagVN: FLAGS.VN,
    flagCN: FLAGS.CN,
    flagGB: FLAGS.GB,
    flagZHVI: FLAGS.ZHVI,
    globe: ICONS.globe(15),
    folder: ICONS.folder(15),
    folderOpen: ICONS.folderOpen(15),
    book: ICONS.book(15),
    formula: ICONS.formula(15),
    handCalc: ICONS.handCalc(15),
    play: ICONS.play(14),
    filePdf: ICONS.filePdf(14),
    solution: ICONS.solution(14),
    cards: ICONS.cards(15),
    keyboard: ICONS.keyboard(15),
    clock: ICONS.clock(14),
    alert: ICONS.alert(15),
    starOn: ICONS.star(15, true),
    starOff: ICONS.star(15, false),
    eye: ICONS.eye(14),
    eyeOff: ICONS.eyeOff(14),
    chevronRight: ICONS.chevronRight(14),
    chevronDown: ICONS.chevronDown(14),
    arrowRight: ICONS.arrowRight(14),
    download: ICONS.download(14),
    check: ICONS.check(14),
    flag: ICONS.flag(14),
    repeat: ICONS.repeat(14),
    layers: ICONS.layers(15),
    image: ICONS.image(14),
    target: ICONS.target(15),
    external: ICONS.external(13),
    close: ICONS.close(14),
  };
}
