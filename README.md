# rayanbashawri.com

The personal website of Rayan Bashawri: three plain HTML pages in English, the same three in Arabic, one stylesheet and two scripts. There is nothing to build.

**It is live from `main`.** GitHub Pages publishes the root of `main`, and `CNAME` points it to `rayanbashawri.com`, so merging into `main` changes the public site.

| File | Holds |
| --- | --- |
| `index.html` | The whole story in one scroll: about, ambition, resume and contact. |
| `ambition.html`, `resume.html` | The full text of these two parts, for visitors who want to read more. The header and footer repeat in each file, so change them in all three. |
| `ar/` | The same three pages in Arabic, laid out from right to left. The pill in the header leads to the same place in the other language. A change to an English page needs the same change here. |
| `assets/site.css` | The look. Colours are the Hexagon System theme, light or dark as the visitor’s device is set. Layout follows the golden ratio: columns 1.618 to 1, type steps of 1.272, spacing 8, 13, 21, 34, 55, 89. |
| `assets/dots.js` | The dots that build every picture, on the home page and beside the titles of the other pages. Each picture is a few drawing lines in `pictures`. The notes of its parts are in the page, in the `parts` lists; the text of a part’s pop-up is the `more` block of its note. `floors`, `things` and `airOf` draw the surroundings of each picture. One scroll, swipe or key moves the home page exactly one picture on. |
| `assets/site.js` | The other movement: titles and rows arriving, pop-out cards. |
| `assets/inter.woff2`, `assets/plex-arabic-*.woff2` | The typefaces, Inter and IBM Plex Sans Arabic, served from the site itself. |

Movement stops for visitors who ask their device for less motion.

To look at it on a computer, run `python3 -m http.server` in this folder and open `http://127.0.0.1:8000`.
