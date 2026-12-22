// ---------------------------------------------------------------------------
// The place of the illustrated header: the fibre running to the city
// ---------------------------------------------------------------------------

const sceneR = (x, y, w, h, fill, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ""} ${extra}/>`;
const sceneP = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const sceneL = (d, stroke, w = 1, extra = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sceneO = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const sceneSeq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const sceneCloud = (x, y, s, fill, line) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${fill}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>` +
  `${sceneL("M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6", line, 1.5, 'opacity=".75"')}</g>`;

// The fibre, from the gauge to the edge of the banner, along the foot of the buildings
export const ST_LINE = "M274 76Q300 83 322 71T366 66T430 59";
// The banner's picture, the right end of a 430 × 80 place (viewBox 210 0 220 80), standing on its 10 px strip: the
// card's own gauge in front (its box is the modem), the fibre at its foot running to the city, light pulses along it
// (fast while a test runs, amber and sparse when the line is slow, none without a result).
export const stSceneSvg = (gauge, night) => {
  const k = (day, dark) => (night ? dark : day);
  const buildings = [
    [318, 44, 15],
    [336, 30, 16],
    [354, 50, 12],
    [368, 22, 17],
    [387, 38, 15],
    [404, 48, 26],
  ];
  const facade = ([x, y, w], i) => {
    const cols = w > 20 ? [3, 11, 19] : [2.5, w - 5.5];
    const windows = sceneSeq(Math.floor((74 - y) / 7), (j) =>
      cols.map((a, c) => sceneR(x + a, y + 4 + j * 7, 3, 3.5, night ? ((i + j + c) % 3 ? "#ffd86b" : "#3d5a78") : "#e6f7f7", 0, night && (i * 3 + j + c) % 7 === 0 ? 'class="st-star tw"' : "")).join(""),
    );
    return sceneR(x, y, w, 80 - y, k(["#7fb9c4", "#94c8cf"], ["#2b4562", "#24405c"])[i % 2]) + windows;
  };
  const stars = [[222, 8, 0.7], [246, 16, 0.6], [292, 7, 0.8], [312, 20, 0.6], [350, 12, 0.7], [394, 26, 0.6]].map(([x, y, s], i) => sceneO(x, y, s, "#fff", `class="st-star${i % 3 ? "" : " tw"}"`)).join("");
  return `<svg class="st-scene" viewBox="210 0 220 80" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    ${night ? `${stars}${sceneO(330, 13, 5.5, "#f1ecd2")}${sceneO(328, 12, 1.4, "#d6cfae")}${sceneO(332, 14.5, 1.7, "#d6cfae")}` : `${sceneO(330, 13, 9.5, "#ffdf70", 'opacity=".35"')}${sceneO(330, 13, 6, "#ffc62e")}`}
    <g class="st-cloud">${sceneCloud(406, 17, 0.55, k("#ffffff", "#4a5d80"), k("#b7cfe6", "#33456a"))}</g>
    ${buildings.map(facade).join("")}
    ${sceneL("M376 22V11", "#7b8794", 1.4)}<circle class="st-beacon" cx="376" cy="10" r="1.8" fill="#ef4444"/>
    <path class="st-cable" d="${ST_LINE}"/>
    <path class="st-pulse" d="${ST_LINE}"/>
    <svg class="st-gauge ${gauge.cls}" x="216" y="20" width="80" height="60" viewBox="8 18 104 78" overflow="visible">
      <path class="face" d="M8 70A52 52 0 0 1 112 70Z"/>${gauge.art}
    </svg>
  </svg>`;
};
