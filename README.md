# Browser Extension

Cross-browser extension built with Vite, compatible with Chrome and Firefox.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Load Extension

**Chrome:** Go to `chrome://extensions`, enable Developer mode, click "Load unpacked", select `dist` folder.

**Firefox:** Go to `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on", select any file in `dist` folder.

## Icons

Add your icons to `public/icons/`:
- icon16.png (16x16)
- icon48.png (48x48)
- icon128.png (128x128)
