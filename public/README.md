# Innoventies Logo Pack

Everything here is generated from the two approved logo files (full logo and I/V symbol).
Brand rules (clear space, minimum size, don'ts) are in the Brand Guidelines document.

## Folder overview

| Folder | What is inside |
|---|---|
| `logo/` | Master PNGs and the light, dark and monochrome logo versions |
| `svg/` | SVG files (see the note below: these embed a high-resolution PNG) |
| `favicon/` | Browser favicons, iOS, Android/PWA and Windows icons, plus manifests |
| `icons/png/` | The I/V symbol at every whole size from 16 to 512 px (`icon-16.png` … `icon-512.png`) |

## Which file to use where

| Need | File |
|---|---|
| Square master (1:1), white background | `logo/innoventies-logo-primary-1x1-1500.png` |
| Transparent 1:1 master | `logo/innoventies-logo-transparent-1x1-1500.png` |
| Websites and presentations, light background | `logo/innoventies-logo-light.png` |
| Websites and presentations, dark background | `logo/innoventies-logo-dark.png` |
| Single-colour print, stamps, embossing (navy) | `logo/innoventies-logo-mono-navy.png` |
| Single-colour on dark or on brand blue (white) | `logo/innoventies-logo-mono-white.png` |
| Icon only (I/V mark), transparent | `logo/innoventies-symbol-transparent.png` |
| Icon only, square, white background | `logo/innoventies-symbol-1x1-1500.png` |
| Icon only, one colour | `logo/innoventies-symbol-mono-navy.png`, `logo/innoventies-symbol-mono-white.png` |
| Browser tab icon | `favicon/favicon.ico` (16, 24, 32, 48, 64, 128, 256 px inside one file) |
| Any exact icon size, 16–512 px | `icons/png/icon-<size>.png` |
| iPhone/iPad home screen | `favicon/apple-touch-icon.png` (180×180) and the `apple-icon-*` sizes |
| Android and installable web app (PWA) | `favicon/android-chrome-192x192.png`, `android-chrome-512x512.png` |
| Android adaptive/maskable icon | `favicon/android-chrome-maskable-192x192.png`, `-512x512.png` |
| Windows tiles | `favicon/ms-icon-*` and `mstile-150x150.png`, configured by `browserconfig.xml` |

## Website setup

1. Upload the `favicon/` folder to the root of your site so files are served from `/favicon/`.
2. Paste the contents of `favicon/head-snippet.html` inside the `<head>` of every page.
3. If you use a different folder, change the paths in `head-snippet.html`, `browserconfig.xml` and `site.webmanifest`.
4. `site.webmanifest` sets the name, `theme_color` (#0081e8) and `background_color` (#FFFFFF). Edit them if needed.

## Icon rules used in this pack

- **Transparent icons** (`favicon-*.png`, `favicon.ico`, `icons/png/`) show the symbol only, with the soft blue background shape removed so edges stay crisp.
- **Sizes 48 px and below** use a simplified symbol without the fine circuit lines, because they disappear at tiny sizes. Larger sizes include them.
- **Apple, Android and Windows icons** have a solid white background. iOS does not support transparent icons and applies its own rounded corners, so the files are plain squares.
- **Maskable icons** keep the symbol inside the centre safe zone so Android can crop them to a circle or rounded square.

## Important note about the SVG files

The source logos were supplied as pixel images (PNG), not vector artwork. The SVG files in `svg/` are valid SVG wrappers that embed a high-resolution transparent PNG. They work anywhere SVG is accepted, but they are **not true vector** and will look soft when enlarged past about 1500 px. The gradients in the logo also make automatic vector tracing look flat and posterised, so tracing was not used.

For billboards, large print or vehicle wraps, ask a designer to redraw the logo as vector (Adobe Illustrator, Figma or Affinity) and replace these files.

## Colours

Navy #0F172A · Blue #0081e8 · Cyan #06B6D4 · Sky Blue #BAE6FD · White #FFFFFF
