# Black Metal for Inkdrop 6

One dark theme with 11 switchable [Base16 Black Metal palettes](https://github.com/metalelf0/base16-black-metal-scheme). The editor, application UI and Markdown preview share the selected colors. The registry preview represents the default Black Metal scheme.

## Installation

1. Download the [source ZIP](https://github.com/glupismeshon/inkdrop-black-metal/archive/refs/heads/main.zip) and extract it. Rename the folder containing `package.json` to `black-metal`.
2. Move that folder into the [Inkdrop packages directory](https://docs.inkdrop.app/reference/user-data-directory). On macOS the manifest should be at `~/Library/Application Support/inkdrop/packages/black-metal/package.json`.
3. Restart Inkdrop. Select **Black Metal** in **Preferences → Themes**. Open the menu on its card, then **Plugin detail → Settings → Color Scheme**. Inkdrop saves the selection.

**Accent intensity** is in the same panel. Choose **Enhanced** (default) for tinted sidebars, code blocks and distinct colors for keywords, functions and strings. Choose **Original** to keep the Base16 accents on neutral surfaces. Both modes follow Inkdrop’s Acrylic setting. The registry preview shows the default scheme in Enhanced mode.

If upgrading from separate packages, first move all old `black-metal` and `black-metal-*` folders outside the packages directory with Inkdrop closed. Choose your previous variant in Color Scheme after installation.

## Keyboard shortcuts

| Platform | Next scheme | Previous scheme |
| --- | --- | --- |
| macOS | `Control + [` | `Control + ]` |
| Windows | `Ctrl + Shift + [` | `Ctrl + Shift + ]` |
| macOS with Vim in the editor | `Control + Shift + [` | `Control + Shift + ]` |

Use the two physical keys immediately to the right of **P** on a US keyboard (Х and Ъ on a Russian keyboard). The Shift shortcuts also work elsewhere on macOS. The selection wraps around and is saved without changing accent intensity. Shortcuts skip form fields and already handled events.

If another tool uses these keys, turn off **Keyboard shortcuts** in the theme settings. You can bind `black-metal:next-scheme` and `black-metal:previous-scheme` in your personal keymap.

## Acrylic and Solid

Each image pairs Acrylic on the left with Solid on the right. Bathory uses the original macOS captures. The other ten previews simulate each palette by recoloring the same captures using the theme CSS. Actual Acrylic colors depend on the desktop background. Click a preview for the 4K image.

| Scheme | Original | Enhanced |
| --- | --- | --- |
| Black Metal | [![Black Metal Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/black-metal/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/black-metal/Original.png) | [![Black Metal Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/black-metal/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/black-metal/Enhanced.png) |
| Bathory | [![Bathory Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/bathory/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/bathory/Original.png) | [![Bathory Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/bathory/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/bathory/Enhanced.png) |
| Burzum | [![Burzum Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/burzum/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/burzum/Original.png) | [![Burzum Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/burzum/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/burzum/Enhanced.png) |
| Dark Funeral | [![Dark Funeral Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/dark-funeral/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/dark-funeral/Original.png) | [![Dark Funeral Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/dark-funeral/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/dark-funeral/Enhanced.png) |
| Gorgoroth | [![Gorgoroth Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/gorgoroth/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/gorgoroth/Original.png) | [![Gorgoroth Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/gorgoroth/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/gorgoroth/Enhanced.png) |
| Immortal | [![Immortal Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/immortal/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/immortal/Original.png) | [![Immortal Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/immortal/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/immortal/Enhanced.png) |
| Khold | [![Khold Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/khold/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/khold/Original.png) | [![Khold Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/khold/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/khold/Enhanced.png) |
| Marduk | [![Marduk Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/marduk/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/marduk/Original.png) | [![Marduk Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/marduk/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/marduk/Enhanced.png) |
| Mayhem | [![Mayhem Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/mayhem/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/mayhem/Original.png) | [![Mayhem Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/mayhem/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/mayhem/Enhanced.png) |
| Nile | [![Nile Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/nile/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/nile/Original.png) | [![Nile Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/nile/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/nile/Enhanced.png) |
| Venom | [![Venom Original](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/venom/Original-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/venom/Original.png) | [![Venom Enhanced](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/venom/Enhanced-preview.png)](https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/venom/Enhanced.png) |

## Variants

| Scheme | Borders · base0A | Headings · base0B |
| --- | --- | --- |
| Black Metal | `#a06666` | `#dd9999` |
| Black Metal (Bathory) | `#e78a53` | `#fbcb97` |
| Black Metal (Burzum) | `#99bbaa` | `#ddeecc` |
| Black Metal (Dark Funeral) | `#5f81a5` | `#d0dfee` |
| Black Metal (Gorgoroth) | `#8c7f70` | `#9b8d7f` |
| Black Metal (Immortal) | `#556677` | `#7799bb` |
| Black Metal (Khold) | `#974b46` | `#eceee3` |
| Black Metal (Marduk) | `#626b67` | `#a5aaa7` |
| Black Metal (Mayhem) | `#eecc6c` | `#f3ecd4` |
| Black Metal (Nile) | `#777755` | `#aa9988` |
| Black Metal (Venom) | `#79241f` | `#f8f7f2` |

Open [preview.html](https://github.com/glupismeshon/inkdrop-black-metal/blob/main/preview.html) locally for sample layouts. Acrylic is controlled by Inkdrop and the operating system.

## Development

Use Node.js 24+, npm and Python 3.10+. Run from the repository root.

```sh
npm ci
npm run build
npm test
```

The build runs Inkdrop’s official palette generator and creates a single manual installation ZIP. Puppeteer uses its downloaded browser or the Chrome binary specified by `PUPPETEER_EXECUTABLE_PATH`. Tests use the original YAML in `schemes.json` to verify all 11 variants in Chromium with a simulated configuration observer.

The root is the only package. For development use `npx ipm link --dev`. An authenticated `npx ipm publish --dry-run` sends a test archive to Inkdrop. See [Creating a theme](https://developers.inkdrop.app/guides/create-a-theme) and the [ipm CLI](https://github.com/inkdropapp/ipm-cli).

## License

MIT. Original palettes © Andrea Schiavini. Default Dark reference © Inkdrop. See [LICENSE](https://github.com/glupismeshon/inkdrop-black-metal/blob/main/LICENSE).
