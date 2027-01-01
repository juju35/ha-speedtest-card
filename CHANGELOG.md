# Changelog

## 1.6.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.5.2 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.5.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.5.0 - 2026-12-22

### Features
- The illustrated header moves from a lawn to the edge of a city: the gauge, larger, stands in front, and the fibre at its foot runs along the buildings, lit at night. The gauge keeps its drawing and its animations, the light pulses still follow the line: fast while a test runs, amber and sparse when it is slow, none without a result.

## 1.4.0 - 2026-12-19

### Features
- **Good for**: a new section tells whether the last test is enough for **streaming** (4K, HD, SD only or too slow), **remote work** (video calls and shared screens: great, good or choppy) and **gaming** (great, playable or laggy, from the ping, jitter and packet loss). One tile per use, tinted amber when the use suffers; click it for the sensor's history. Hidden with `show_uses: false`, foldable (`collapsed: [uses]`), in every language of the card.

## 1.3.6 - 2026-12-10

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded. Every card and visual editor configured so far is now redrawn, attached or not; the visual editor sets its labels again once the translations are in; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load is fetched again a few times, with a growing delay.
- **Outlined buttons, as in the other ha-\* cards**: the "Run a test" button, the buttons of the popup and its presets are no longer filled — an outline on a see-through face, tinted lightly on hover; the running test is outlined in its blue.

## 1.3.5 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a fraction of a pixel kept the old placement, the title cut beside the pill.
- Status pill: a title cut by less than a pixel is now seen — its whole width is measured from its text (fractional), not from the whole-pixel scroll width.

## 1.3.4 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 1.3.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.3.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.3.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.3.0 - 2026-11-20

### Features
- Visual editor: the jitter sensor and the device of the speed test (when you have several), translated in every language.

### Fixes
- The history is converted to Mbit/s with the sensor's unit, as the current value: a sensor in kbit/s, MB/s or MiB/s no longer skews the chart, the average, the slowest test and the median that *Slow* is measured against.
- `upload`, `ping` and `jitter` set in the configuration are used without a `download` sensor too (they were ignored).
- `plan_upload` is used: the upload line turns amber under `alert_ratio` of it.
- The mini card's description in the card picker no longer mentions a sparkline it does not have.
- A card that leaves the page clears its pending timers (the end of a speed test it started, the pill measurement); back on the page, the end of a test still running is drawn on time.

### Performance
- The states are counted once per update instead of twice (the card's and the model's lookups).

### Maintenance
- CI: the validation job caches the npm downloads.

## 1.2.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.2.0 - 2026-11-17

### Features
- Illustrated header, 90 px on the full and the mini card: the title, subtitle and status chip on the sky, the card's gauge standing on a lawn strip with a fibre line on poles running to a house. Light pulses run along the line: fast while a test runs, sparse and amber when the line is slow, none without a result. The round Wi-Fi icon takes the colour of the status (accent, blue while testing, amber when slow, red without a result).
- The status pill is in the icon's colour (frosted on the sky), on the title row right after the title only when the whole title and its whole label fit there (measured, in every language); otherwise on its own line under the subtitle (then kept to one line), and only its dot when even that does not fit in the banner above the lawn or beside the scene, or on a card 200 px wide or less. The same rule on the classic header. The mini card's expand / collapse button sits in the banner's top right corner (24 px, frosted), like the other cards; the scene leaves the title a little more room.
- Night picture (moon, stars, lit window) when `sun.sun` is below the horizon or with the dark theme; `illustration_theme: day | night` forces one, `illustration: false` brings back the classic header. Both options are in the visual editors, translated in every language.
- Night picture with the dark theme even while the sun is up (a day picture would glare on a dark dashboard); `illustration_theme: day | night` still forces one.

## 1.1.0 - 2026-11-16

### Features
- New look, as the other cards: the gauge drawn as an illustration next to the download speed in large and colored lines (upload, ping, share of the plan); average, slowest and server as tiles, the slowest tinted when it is slow; the history's download filled; a *Run a test* button with the time of the last test. The mini card gets a small gauge.
- Netgear routers: their speed test (downlink and uplink bandwidth, average ping) is found on its own, and run again from the card.

### Fixes
- Speeds in KiB/s, MiB/s or GiB/s (Home Assistant's binary data-rate units) are converted to Mbit/s.
- Ookla Speedtest: *Run a test* runs the test of the card's download sensor only.
- A router's restart or firmware button is no longer taken for the speed test button.
- Netgear: the router is found even when a device of a client it tracks comes first.
- The share of the plan is coloured by the download speed alone: a high ping no longer turns it orange.

## 1.0.0 - 2026-11-16

First release.

### Features
- **Speedtest Card** (`custom:speedtest-card`): download gauge against your plan, upload, ping, jitter and packet loss, a history of the last days from the recorder with the plan's line and the slowest test, average, slowest and server, and a button that runs a test.
- **Speedtest Mini Card** (`custom:speedtest-mini-card`): compact view with the download in large, upload and ping, the week's sparkline and a run button; the detail button switches to the full card.
- Speedtest.net, Fast.com, iperf3, Ookla Speedtest and Speedtest Tracker found through the entity and device registries, each test run its own way; any sensors in the configuration.
- Status chip: normal, slow (under a share of the plan or the median), high latency, testing.
- Animation while a test runs (a dot sweeping the gauge).
- Visual editor for both cards; light and dark themes; 22 languages, English in the bundle and every other language in its own file loaded on demand.
