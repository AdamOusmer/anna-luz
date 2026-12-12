[forks-shield]: https://img.shields.io/github/forks/AdamOusmer/anna-luz.svg?style=for-the-badge
[forks-url]: https://github.com/AdamOusmer/anna-luz/network/members
[stars-shield]: https://img.shields.io/github/stars/AdamOusmer/anna-luz.svg?style=for-the-badge
[stars-url]: https://github.com/AdamOusmer/anna-luz/stargazers
[issues-shield]: https://img.shields.io/github/issues/AdamOusmer/anna-luz.svg?style=for-the-badge
[issues-url]: https://github.com/AdamOusmer/anna-luz/issues
[license-shield]: https://img.shields.io/badge/Font%20License-OFL%201.1-287158.svg?style=for-the-badge
[license-url]: OFL.txt
[release-shield]: https://img.shields.io/github/v/release/AdamOusmer/anna-luz?style=for-the-badge
[release-url]: https://github.com/AdamOusmer/anna-luz/releases/latest

<div align="center">

[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Font License][license-shield]][license-url]
[![Release][release-shield]][release-url]

<a href="https://anna-luz.adam-ousmer.dev">
  <img src=".github/assets/wordmark.png" alt="Anna Luz wordmark" width="360">
</a>

<h3 align="center">Anna Luz</h3>

<p align="center">
  A variable sans from Luzir Studio.
  <br />
  Three numeral designs for desktop and web.
  <br />
  <br />
  <a href="https://anna-luz.adam-ousmer.dev"><strong>Explore the specimen »</strong></a>
  <br />
  <a href="#getting-started">Install the font</a>
  &middot;
  <a href="https://github.com/AdamOusmer/anna-luz/releases/latest">Download the family</a>
  &middot;
  <a href="https://github.com/AdamOusmer/anna-luz/issues/new">Report an issue</a>
</p>

</div>

***

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About The Project</a></li>
    <li><a href="#getting-started">Getting Started</a></li>
    <li><a href="#repository-layout">Repository Layout</a></li>
    <li><a href="#development">Development</a></li>
    <li><a href="#license">License</a></li>
  </ol>
</details>

***

## About The Project

Anna Luz is a variable sans with angled cuts on the tall letters and softer lowercase shapes. Cut, Arc and Classic share the same alphabet and each have their own numerals. All three span weights 400–700 and support tabular figures.

The [online specimen](https://anna-luz.adam-ousmer.dev) lets you type your own sample, compare numeral designs and browse the glyph set.

## Getting Started

[Download the family][release-url]. Install the TTF files for desktop use. For a website, copy the WOFF2 files you use and include `OFL.txt` with the fonts.

```css
@font-face {
  font-family: "Anna Luz Cut";
  src: url("./woff2/AnnaLuz-Cut.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
```

Set `font-variant-numeric: tabular-nums` for figures that align in columns.

## Repository Layout

| Path | Contents |
| --- | --- |
| `fonts/ttf/` | Desktop font files for Cut, Arc and Classic. |
| `src/assets/fonts/` | WOFF2 fonts that Astro fingerprints for the specimen. |
| `src/components/home/` and `src/script/` | Specimen sections and interactions. |
| `public/anna-luz/` | The font download and license served by the site. |
| `licenses/` | Upstream license notices. |

## Development

Use Node.js 22.23.4 or later and Bun 1.4.5.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [the local specimen](http://127.0.0.1:5184). Run `bun run build` to generate and check the static site in `dist/`. Push a version tag matching `package.json` to build the site and publish the font archive and its SHA-256 checksum to GitHub Releases.

## License

The Anna Luz font binaries are licensed under the [SIL Open Font License 1.1](OFL.txt). The family archive includes this license and the [upstream copyright and license notices](licenses/).
