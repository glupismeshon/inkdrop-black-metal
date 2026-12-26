# Black Metal for Inkdrop 6

Eleven dark themes built from [metalelf0’s Base16 Black Metal schemes](https://github.com/metalelf0/base16-black-metal-scheme). Each folder in [packages](packages) is a complete Inkdrop 6 theme with UI, editor syntax and Markdown preview styles.

The editor uses a black background and light grey text. The first accent marks blockquote borders and tinted selections. The second highlights headings, links and strings. Open [preview.html](preview.html) locally for a side-by-side mockup. Acrylic depends on the desktop app and operating system.

## Installation

1. Download the [source ZIP](https://github.com/glupismeshon/inkdrop-black-metal/archive/refs/heads/main.zip) and extract it.
2. Copy the individual folders you want from `packages/` into the `packages/` folder in your [Inkdrop user data directory](https://docs.inkdrop.app/reference/user-data-directory). On macOS this is `~/Library/Application Support/inkdrop/packages/`. Keep one folder per theme, e.g. `packages/black-metal-bathory/package.json`.
3. Restart Inkdrop and select a variant in **Preferences → Themes**.

To uninstall, switch to another theme and remove the copied folder. No build step is needed for manual installation.

## Variants

| Theme | Borders · base0A | Headings · base0B |
| --- | --- | --- |
| [Black Metal](packages/black-metal) | `#a06666` | `#dd9999` |
| [Black Metal (Bathory)](packages/black-metal-bathory) | `#e78a53` | `#fbcb97` |
| [Black Metal (Burzum)](packages/black-metal-burzum) | `#99bbaa` | `#ddeecc` |
| [Black Metal (Dark Funeral)](packages/black-metal-dark-funeral) | `#5f81a5` | `#d0dfee` |
| [Black Metal (Gorgoroth)](packages/black-metal-gorgoroth) | `#8c7f70` | `#9b8d7f` |
| [Black Metal (Immortal)](packages/black-metal-immortal) | `#556677` | `#7799bb` |
| [Black Metal (Khold)](packages/black-metal-khold) | `#974b46` | `#eceee3` |
| [Black Metal (Marduk)](packages/black-metal-marduk) | `#626b67` | `#a5aaa7` |
| [Black Metal (Mayhem)](packages/black-metal-mayhem) | `#eecc6c` | `#f3ecd4` |
| [Black Metal (Nile)](packages/black-metal-nile) | `#777755` | `#aa9988` |
| [Black Metal (Venom)](packages/black-metal-venom) | `#79241f` | `#f8f7f2` |

## Development

Use Node.js 24+, npm and Python 3.10+. Run from the repository root.

```sh
npm ci
npm run build
npm test
```

The builder reads the original YAML strings in `schemes.json`, maps colors to the Inkdrop Default Dark 3.0.0 token names, then calls Inkdrop’s official `generate-palette` in each package. Puppeteer uses its downloaded browser or the Chrome binary specified by `PUPPETEER_EXECUTABLE_PATH`. The ZIP contains only the theme folders. Tests verify resolved CSS values, theme manifests and the file list from an offline npm packing simulation.

For local development, use `npx ipm link ./packages/black-metal-bathory --dev` and launch Inkdrop in development mode. The repository root is private to npm. Run registry commands against an individual package directory. The authenticated `npx ipm publish ./packages/black-metal-bathory --dry-run` sends a test archive to Inkdrop without publishing it.

See [Creating a theme](https://developers.inkdrop.app/guides/create-a-theme) and the [ipm CLI](https://github.com/inkdropapp/ipm-cli).

## License

MIT. Original palettes © Andrea Schiavini. Default Dark token reference © Inkdrop. See [LICENSE](LICENSE) for notices.
