# 欧洲历代全史 · A History of Europe

A bilingual (中文 / 中+EN / English) history of Europe from the Neolithic to today's EU, as one static web page.

- 14 tabs: overview, timeline, maps, stories, states, rulers & leaders, people, relationship maps, laws & reforms, events, videos, China & the world, charts, sources
- 123 states and periods on 17 country lines, 1,639 rulers and leaders, 315 people, 363 events, 110 laws and reforms, 22 stories, 12 relationship maps, 48 videos
- 30 historical border maps (1500 BC – 2010) with today's borders and old/new place names
- In pop-ups: read Wikipedia articles in place, Wikimedia Commons pictures, embedded YouTube videos (these need the page served from its own site, e.g. GitHub Pages)
- Installable as a phone app (manifest + service worker)

Open `index.html` through any static web server, or turn on GitHub Pages (Settings > Pages > Deploy from a branch > main / root).

## Credits and licences

- `maps/` is derived from [historical-basemaps](https://github.com/aourednik/historical-basemaps) by André Ourednik, licensed **GPL-3.0**; clipped to Europe and simplified with mapshaper. Ancient borders are approximate.
- `lib/echarts.min.js` is [Apache ECharts](https://echarts.apache.org/) 4.9, Apache-2.0.
- Wikipedia text and Commons pictures are loaded live and remain under their own licences (CC BY-SA etc.); videos are embedded from YouTube and belong to their channels.
- `tools/` holds the data checks used while building the page.
