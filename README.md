# Black Metal for Inkdrop 6

One dark theme with 11 switchable [Base16 Black Metal palettes](https://github.com/metalelf0/base16-black-metal-scheme). The editor, application UI and Markdown preview share the selected colors. The registry preview represents the default Black Metal scheme.

## Installation

1. Download the [source ZIP](https://github.com/glupismeshon/inkdrop-black-metal/archive/refs/heads/main.zip) and extract it. Rename the folder containing `package.json` to `black-metal`.
2. Move that folder into the [Inkdrop packages directory](https://docs.inkdrop.app/reference/user-data-directory). On macOS the manifest should be at `~/Library/Application Support/inkdrop/packages/black-metal/package.json`.
3. Restart Inkdrop. Select **Black Metal** in **Preferences → Themes**. Open the menu on its card, then **Plugin detail → Settings → Color Scheme**. Inkdrop saves the selection.

If upgrading from separate packages, first move all old `black-metal` and `black-metal-*` folders outside the packages directory with Inkdrop closed. Choose your previous variant in Color Scheme after installation.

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

Open [preview.html](preview.html) locally for sample layouts. Acrylic is controlled by Inkdrop and the operating system.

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

MIT. Original palettes © Andrea Schiavini. Default Dark reference © Inkdrop. See [LICENSE](LICENSE).
