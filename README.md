# ELGATO Kids

ELGATO Kids is an early-stage Stream Deck + Three.js project for kid-friendly games. The first target device is an Elgato Stream Deck Mini with 6 membrane keys.

The current milestone is hardware and plugin validation: prove that physical button presses can reach TypeScript plugin code, then shape the plugin into a reusable 6-button controller for a future browser game.

## Current Status

Validation date: 2026-05-01

| Item | Status | Result |
| --- | --- | --- |
| Node.js | Passed | `v25.2.1`, compatible with the SDK requirement for Node.js 24+ |
| npm | Passed | `11.6.2` |
| Stream Deck CLI | Passed | Installed `@elgato/cli@1.7.4` |
| `streamdeck -v` | Passed | `1.7.4` |
| `sd -v` | Passed | `1.7.4` |
| USB device detection | Passed | macOS sees `Stream Deck Mini` |
| Stream Deck desktop App | Passed | `/Applications/Elgato Stream Deck.app`, version `7.4.1` |
| Plugin creation | Passed | Created `com.memorysaver.elgato-kids` |
| Plugin validation | Passed | `streamdeck validate` succeeds |
| Plugin build | Passed | `npm run --prefix elgato-kids build` succeeds |
| Plugin restart | Passed | `streamdeck restart com.memorysaver.elgato-kids` succeeds |
| Physical key event path | Passed | The generated Counter action incremented when a physical key was pressed |
| Kids Button framework | In progress | Six fixed actions are scaffolded as `Button 1` through `Button 6` |
| Bundled Mini profile | In progress | `profiles/ELGATO Kids Mini.streamDeckProfile` is registered in the plugin manifest |

## Requirements

- Node.js 24 or newer
- npm
- Elgato Stream Deck desktop App 7.1 or newer
- Elgato Stream Deck CLI

Install the CLI:

```bash
npm install -g @elgato/cli@latest
```

Verify the CLI:

```bash
streamdeck -v
sd -v
```

## Hardware Validation

macOS detected the connected device in the USB registry:

```text
USB Product Name = Stream Deck Mini
USB Vendor Name = Elgato
USB Serial Number = AB3LA5161ITW9I
idProduct = 184
idVendor = 4057
```

This confirms that USB power and device detection are working. The Stream Deck desktop App is still required for the official plugin workflow.

## CLI, App, and Plugin Roles

The official CLI does not directly assign actions to physical keys and does not directly control the USB device. The responsibilities are:

```text
Stream Deck CLI     -> create, link, validate, pack, and restart plugins
Stream Deck App     -> manage the device, profiles, layout, and key placement
ELGATO Kids plugin  -> react to key events and update button titles/images/state
```

Before the desktop App was installed, `streamdeck list --all` failed because the App had not created its plugin directory:

```text
ENOENT: no such file or directory, scandir
/Users/memorysaver/Library/Application Support/com.elgato.StreamDeck/Plugins
```

After installing and launching the desktop App, the CLI can see the plugin:

```text
com.elgato.keycreator
com.elgato.tutorial
com.memorysaver.elgato-kids -> /Users/memorysaver/Documents/github/ELGATO-Kids/elgato-kids/com.memorysaver.elgato-kids.sdPlugin
```

## Kids Button Framework

The plugin is moving from the generated Counter example to six fixed actions:

| Stream Deck action | UUID | Default title | Slot |
| --- | --- | --- | --- |
| Button 1 | `com.memorysaver.elgato-kids.button1` | `1` | `1` |
| Button 2 | `com.memorysaver.elgato-kids.button2` | `2` | `2` |
| Button 3 | `com.memorysaver.elgato-kids.button3` | `3` | `3` |
| Button 4 | `com.memorysaver.elgato-kids.button4` | `4` | `4` |
| Button 5 | `com.memorysaver.elgato-kids.button5` | `5` | `5` |
| Button 6 | `com.memorysaver.elgato-kids.button6` | `6` | `6` |

Each action maps to one stable slot. After the six actions are placed once in the desktop App, the plugin can control each key's title, future image, visual state, and behavior.

The current event path is:

```text
Physical key
  -> Stream Deck App
  -> ELGATO Kids Button action
  -> typed key event
  -> stub game bridge
  -> future Three.js game
```

The bridge is intentionally a stub for now. It logs typed key events locally and gives the future game integration a stable interface without adding WebSocket or HTTP runtime yet.

## One-Time Button Placement

1. Open Stream Deck desktop App.
2. Confirm that the Stream Deck Mini is visible.
3. Find the `ELGATO Kids` category.
4. Drag `Button 1` through `Button 6` onto the six physical keys.
5. Press each key.
6. Confirm each key displays its slot number and the plugin logs the matching button slot.

Official CLI can link and restart the plugin, but key placement is still managed by the desktop App or profiles.

## Bundled Stream Deck Mini Profile

The plugin includes a preconfigured Stream Deck Mini profile:

```text
elgato-kids/com.memorysaver.elgato-kids.sdPlugin/profiles/ELGATO Kids Mini.streamDeckProfile
```

It is registered in `manifest.json` with:

```json
{
  "Name": "profiles/ELGATO Kids Mini",
  "DeviceType": 1,
  "Readonly": false,
  "DontAutoSwitchWhenInstalled": false,
  "AutoInstall": true
}
```

`DeviceType: 1` targets Stream Deck Mini. The profile lays out the six Kids Button actions like this:

```text
0,0 -> Button 1
1,0 -> Button 2
2,0 -> Button 3
0,1 -> Button 4
1,1 -> Button 5
2,1 -> Button 6
```

The Stream Deck desktop App is still required as the runtime, but bundled profiles let users install or apply the six-button layout without manually dragging every action.

## Development Commands

Build the plugin:

```bash
npm run --prefix elgato-kids build
```

Validate the plugin:

```bash
streamdeck validate elgato-kids/com.memorysaver.elgato-kids.sdPlugin
```

Restart the plugin in Stream Deck App:

```bash
streamdeck restart com.memorysaver.elgato-kids
```

Run in watch mode:

```bash
npm run --prefix elgato-kids watch
```

List installed plugins:

```bash
streamdeck list --all
```

## Next Architecture Step

The first game will be a number game. The six keys can start as numbers `1` through `6`, then later become answer choices, movement buttons, retry/next controls, or visual prompts.

Planned data flow:

```text
Stream Deck Mini
  -> Stream Deck App
  -> ELGATO Kids Plugin
  -> local bridge, probably WebSocket first
  -> Three.js game page
```

## References

- [Elgato Stream Deck SDK GitHub](https://github.com/elgatosf/streamdeck)
- [Stream Deck CLI Introduction](https://docs.elgato.com/streamdeck/cli)
- [Stream Deck SDK Getting Started](https://docs.elgato.com/streamdeck/sdk/introduction/getting-started)
