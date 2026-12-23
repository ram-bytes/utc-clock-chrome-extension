# UTC Clock & Epoch Converter

**Available on the Chrome Web Store:** [UTC Clock & Epoch Converter](https://chromewebstore.google.com/detail/utc-clock-epoch-converter/jooaafohejjogngjddkfnjphegfngbla)

A minimal Chrome extension that displays the current UTC time in the toolbar badge, updated every minute.

## Features

- 🔢 Built-in Unix timestamp converter supporting seconds, milliseconds, microseconds, and nanoseconds
- 🌍 Add clocks for 3,600+ cities, 1,100+ airports and 19 time zones from one search box
- ⏩ Slide any clock back or ahead in time, in 15-minute steps, and every clock and the epoch move with it
- 🌙 Day and evening shown on each clock, with hours you can change
- 🌗 Dark or light theme
- 🎨 Accent color for the popup, badge and icon — choose from 8 presets or pick any custom color
- 🕐 12-hour or 24-hour time, with or without seconds
- 🪟 Opens in its own window, to keep it in view while you work
- 💾 Your clocks and settings are saved and restored across sessions

![Popup](screenshots/popup.png)

## Development

Run `npm install` after cloning to wire up the git hooks. Tests run automatically before each commit via a pre-commit hook (`hooks/pre-commit`) — the commit is blocked if any test fails. To run tests manually:

```
npm test
```

## Data

City names and time zones in `places.js` come from [GeoNames](https://www.geonames.org) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), and airports from [OurAirports](https://ourairports.com/data/) (public domain).
