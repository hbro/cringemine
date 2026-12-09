# Cringemine

A gloriously ugly 1990s homepage theme for [Redmine](https://www.redmine.org/) 6, as a userscript. Best viewed with Netscape Navigator 4.0 at 800×600.

Comic Sans, rainbow headers, flashing sirens, police tape, a `<marquee>` ticker, Windows 95 buttons, blinking error messages, a visitor counter, a webmaster's corner and self-awarded awards. Comments become a guestbook.

| Normal | Christmas |
| --- | --- |
| ![Normal variant](screenshots/normal.png) | ![Christmas variant](screenshots/christmas.png) |

## Variants

- **normal**: the full 1997 experience.
- **christmas**: everything above, plus blinking string lights, a garland, falling snow, tinsel, a dancing tree with a countdown to Christmas, a 🎄 cursor and really bad puns hidden all over the place. Some are tooltips, some are not. Have a look around (and maybe type something festive).
- **auto** (default): christmas in December, normal the rest of the year.

## Install

1. Install a userscript manager such as [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/).
2. Open [`cringemine.user.js`](https://github.com/hbro/cringemine/raw/main/cringemine.user.js) and install it.
3. The script only matches `https://redmine.example/*`. Add your own Redmine's address as a user match in the script's settings in your userscript manager (this survives updates).

## Controls

| | Button (bottom right) | Keyboard |
| --- | --- | --- |
| Turn the theme on/off | 📟 Back to 2026 | Alt+Shift+9 |
| Cycle variant: auto → normal → christmas | 🗓️ Variant | Alt+Shift+0 |

Both settings are stored in your browser's `localStorage`. If your system asks for reduced motion, the blinking, spinning and snow are turned off.

## Notes

- Everything is inline: no images, fonts or scripts are loaded from other hosts.
- Like [neomine](https://github.com/roerbakei/neomine), the style is placed right after Redmine's `application.css`, where a real theme would load.
- Tested on Redmine 6 (redmine.org). Plugins with their own markup may look even worse. That's a feature.

## License

[MIT](LICENSE)
