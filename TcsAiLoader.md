# TcsAiLoader

Animated TCS "AI Fridays" loader — a ripple-ring chase animation built from
the original vector artwork, plus a static wordmark/sparkle layer. Ships as
two files:

- `TcsAiLoader.jsx` — the animated logo component.
- `AppLoadingOverlay.jsx` — a full-screen boot-splash wrapper around it.

These replace the older `TcsAiLoaderOverlay_Black.jsx` (black-on-white) and
`TcsAiLoader_FromSVG.jsx` (white-on-dark) files, which duplicated the same
path data twice. This version merges them into one component, with color
controlled by a `mode` prop.

## Install

Copy both files into your project (e.g. `src/components/`). No extra
dependencies — just React.

## `TcsAiLoader`

```jsx
import TcsAiLoader from "./TcsAiLoader";

<TcsAiLoader mode="dark" />   // white-on-dark, for dark-mode screens
<TcsAiLoader mode="light" />  // black-on-white, for light-mode screens
<TcsAiLoader />               // auto-detects via prefers-color-scheme
```

If your app has an existing theme context or toggle, pass its current value
straight into `mode` so the loader follows the in-app setting rather than
just the OS setting:

```jsx
const { theme } = useTheme(); // "light" | "dark"
<TcsAiLoader mode={theme} />
```

### Props

| Prop            | Type              | Default | Description                                                        |
|-----------------|-------------------|---------|----------------------------------------------------------------------|
| `mode`          | `"light" \| "dark"` | auto (`prefers-color-scheme`) | Fill color: white on dark, black on light. |
| `stepMs`        | `number`          | `220`   | Milliseconds between animation steps in the ripple chase.          |
| `size`          | `number`          | `269`   | Width in px (height scales to match the source aspect ratio).      |
| `showStaticArt` | `boolean`         | `true`  | Show the static wordmark/AI/caption/sparkle layer.                 |
| `style`         | `object`          | —       | Merged into the root `<svg>` style.                                |
| `className`     | `string`          | —       | Applied to the root `<svg>`.                                       |

Respects `prefers-reduced-motion`: the animation stops and all rings render
at full opacity instead of chasing.

## `AppLoadingOverlay`

Full-screen splash for app boot. Gate it behind whatever "still loading"
condition you have (auth check, initial data fetch, asset preload), and pass
your theme through:

```jsx
import { useState, useEffect } from "react";
import AppLoadingOverlay from "./AppLoadingOverlay";

function App() {
  const { theme } = useTheme(); // "light" | "dark"
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    init().then(() => setBooting(false));
  }, []);

  if (booting) return <AppLoadingOverlay mode={theme} />;
  return <RestOfApp />;
}
```

### Props

| Prop         | Type              | Default                          | Description                          |
|--------------|-------------------|-----------------------------------|---------------------------------------|
| `mode`       | `"light" \| "dark"` | —                                | Passed through to `TcsAiLoader`.      |
| `background` | `string`          | `#fff` (light) / `#0a0a0a` (dark) | Overlay background color override.   |

## Migrating from the old files

Delete `TcsAiLoaderOverlay_Black.jsx` and `TcsAiLoader_FromSVG.jsx` once
`TcsAiLoader.jsx` is in place — same geometry, same animation timing, no
visual change other than following `mode` instead of being hardcoded per
file.
