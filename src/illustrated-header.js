// ---------------------------------------------------------------------------
// Illustrated header
// ---------------------------------------------------------------------------

// Night picture: forced by illustration_theme, else Home Assistant's dark theme alone (a light theme keeps the day
// picture after sunset).
export const stIsNight = (hass, config) => {
  const theme = config?.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};

// The banner's ground strip (the lawn), that the title block keeps clear of, and the gap between the title and the
// status pill on its row (.trow).
export const PILL_GROUND_PX = 10;
export const PILL_GAP_PX = 8;

export const ST_BANNER_STYLE = `
  .banner { position: relative; overflow: hidden; height: 90px; color: #0d2a45; --st-scene-w: min(224px, 46cqw);
            background: linear-gradient(90deg, #eefaf8 0%, #e2f6f3 34%, #9fdcd6 100%); }
  .banner.night { color: #fff; background: linear-gradient(90deg, #14233f 0%, #1b2f52 40%, #294468 100%); }
  /* The ground: a 10 px strip under the whole banner, edge to edge, the fibre lit along it. */
  .st-ground { position: absolute; left: 0; right: 0; bottom: 0; height: 10px;
               background: repeating-linear-gradient(90deg, #58c1ff 0 14px, transparent 14px 22px) 0 4px / 100% 1.6px no-repeat #1d3a63; }
  .night .st-ground { background-color: #0f1f3a; }
  .st-scene { position: absolute; right: 0; bottom: 10px; width: var(--st-scene-w); height: 80px; overflow: visible; }
  .htext { position: absolute; left: 12px; top: 0; bottom: 10px; right: calc(var(--st-scene-w) + 4px); display: flex; align-items: center; gap: 10px; min-width: 0; }
  /* Title row: the title, then the status pill 8 px after it (in the icon's colour, see .trow); the subtitle under. */
  .htext .titles { flex: 1 1 auto; min-width: 0; justify-content: center; gap: 1px; }
  .banner .name { font-weight: 600; }
  .banner .sub { color: #3b5b78; }
  .banner.night .sub { color: rgba(255,255,255,.78); }
  /* The round icon on the sky, tinted by the status: accent when all is well, blue while testing, amber when slow, red without a result. */
  .banner .type-icon { background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--st-tint) 25%, transparent); }
  .banner .type-icon .icon { fill: color-mix(in srgb, var(--st-tint) 82%, #0d2a45); }
  .banner.night .type-icon { background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
  .banner.night .type-icon .icon { fill: color-mix(in srgb, var(--st-tint) 62%, #fff); }
  .banner .chip { line-height: 16px;
                  background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }
  .banner.night .chip { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }
  .banner .chip .dot { width: 7px; height: 7px; }
  /* The expand / collapse button: 24 px, round, frosted, in the banner's top right corner. */
  .banner .zoom { position: absolute; z-index: 2; top: 5px; right: 5px; width: 24px; height: 24px; margin: 0; color: #33506b;
                  background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7);
                  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
  .banner .zoom:hover { background: rgba(255,255,255,.75); color: #33506b; }
  .banner.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .banner.night .zoom:hover { background: rgba(255,255,255,.22); color: #fff; }
  .st-star { fill: #fff; opacity: .8; } .st-star.tw { animation: st-twinkle 3.2s ease-in-out infinite alternate; }
  .st-cloud { animation: st-drift 7s ease-in-out infinite alternate; }
  .st-beacon { animation: st-twinkle 1.2s ease-in-out infinite alternate; }
  .st-cable { stroke: #0b5f86; stroke-width: 4.4; fill: none; stroke-linecap: round; } .night .st-cable { stroke: #0b4a6b; }
  .st-pulse { stroke: #7fe6ff; stroke-width: 2.2; fill: none; stroke-linecap: round; stroke-dasharray: 4 26; animation: st-pulse 1.4s linear infinite; }
  .st-testing .st-pulse { stroke-dasharray: 6 12; animation-duration: .6s; }
  .st-warn .st-pulse { stroke: #ffb02e; stroke-dasharray: 3 45; animation-duration: 3.2s; }
  .st-crit .st-pulse { display: none; }
  .st-crit .st-cable { stroke: #8a98a6; stroke-dasharray: 1 7; }
  /* The gauge on the ground keeps the card's drawing, inked for the sky behind it. */
  .st-gauge { --primary-text-color: #1d3550; --secondary-text-color: #4a6680; }
  .night .st-gauge { --primary-text-color: #e8eef6; --secondary-text-color: #a9b8c8; }
  .st-gauge .face { fill: rgba(255,255,255,.88); } .night .st-gauge .face { fill: rgba(20,38,66,.9); }
  .st-gauge .box { fill: #eef2f6; } .night .st-gauge .box { fill: #2c3a4e; }
  /* The gauge sits in the banner: the hero shows its text alone, unless the card is too narrow for the picture. */
  .banner ~ .content .hero-art.gauge { display: none; }
  @keyframes st-pulse { to { stroke-dashoffset: -30; } }
  @keyframes st-drift { to { transform: translateX(-4px); } }
  @keyframes st-twinkle { from { opacity: .3; } to { opacity: .9; } }
  @container (max-width: 300px) {
    .st-scene { display: none; }
    .htext { right: 36px; }
    .banner ~ .content .hero-art.gauge { display: grid; }
  }
  @container (max-width: 200px) {
    .banner ~ .content.mini .hero-art.gauge { display: none; }
  }
`;
