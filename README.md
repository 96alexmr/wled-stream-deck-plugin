# WLED Controller for Stream Deck

![WLED Controller for Stream Deck](docs/hero.png)

Control your WLED LED devices directly from your Stream Deck — no app switching required.

WLED Controller connects to any WLED device on your local network and puts your most-used lighting controls on your Stream Deck buttons. Whether you're streaming, gaming, or setting the mood, your lights are one press away.

## Install

**Elgato Marketplace (recommended):**  
[![Get it on the Elgato Marketplace](docs/marketplace-badge-light.png#gh-light-mode-only)](https://marketplace.elgato.com/product/wled-controller-5078ac93-4422-4b1e-9bd3-9a7b230dd08a)
[![Get it on the Elgato Marketplace](docs/marketplace-badge-dark.png#gh-dark-mode-only)](https://marketplace.elgato.com/product/wled-controller-5078ac93-4422-4b1e-9bd3-9a7b230dd08a)

**Manual install:**  
Download the latest `.streamDeckPlugin` file from [Releases](../../releases/latest) and double-click to install.

**From source:**  
See [Building from source](#building-from-source) below.

## Features

**Power Toggle** — Turn your WLED device on or off. Button icon reflects the live state automatically when Stream Deck loads.

**Select Preset** — Load any of your saved WLED presets instantly. The button label shows the preset name so you always know what each key does.

**Select Effect** — Activate any WLED effect across all LED segments simultaneously.

**Set Color** — Assign a specific RGB color to a button. The button face shows a live preview of the color you've set.

**Set Brightness** — Set your LEDs to a specific brightness level. Button label shows the exact percentage.

**WLED Status** — A live status button that displays your current brightness and active color, updated automatically every 10 seconds. Press it anytime for an instant refresh.

## Requirements

- A WLED device accessible on your local network
- WLED firmware (any recent version)
- Stream Deck software 6.9 or later
- Windows 10 or later

## Setup

Add any action to your deck, enter your WLED device's IP address in the property inspector, and you're ready to go. Each button verifies the connection and shows your device name so you know you're targeting the right controller.

For **Select Preset** and **Select Effect**, click **Load from Device** to fetch your available presets and effects directly from your WLED.

## Building from source

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Build the plugin:
   ```
   npm run build
   ```
4. Bundle for installation:
   ```
   node scripts/bundle.cjs
   ```
5. Double-click `WLED Controller.streamDeckPlugin` to install

## License

MIT — see [LICENSE](LICENSE)

Third-party licenses are listed in [LICENSES.txt](me.alexmr.wled-controller.sdPlugin/LICENSES.txt).
