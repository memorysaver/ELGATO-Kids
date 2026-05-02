# ELGATO Kids

ELGATO Kids is a local-first Stream Deck + browser game project for kid-friendly learning games. The first playable milestone is **Number Train**, a 2D Phaser game where a child recognizes a number block on a train and answers with the six physical keys on an Elgato Stream Deck Mini.

## Current Status

Validation started on 2026-05-01. The hardware/plugin path is working, and the first local game bridge is now in place.

| Area | Status | Result |
| --- | --- | --- |
| Node.js | Passed | `v25.2.1`, compatible with the SDK requirement for Node.js 24+ |
| npm | Passed | `11.6.2` |
| Bun | Passed | `1.2.18` |
| Stream Deck CLI | Passed | Installed `@elgato/cli@1.7.4` |
| USB device detection | Passed | macOS sees `Stream Deck Mini` |
| Stream Deck desktop App | Passed | `/Applications/Elgato Stream Deck.app`, version `7.4.1` |
| Plugin build | Passed | `npm run --prefix elgato-kids build` succeeds |
| Plugin validation | Passed | `streamdeck validate elgato-kids/com.memorysaver.elgato-kids.sdPlugin` succeeds |
| Local Phaser game | Passed | `bun run build:game` succeeds |
| Local WebSocket bridge | Passed | Relays plugin `button.down` events and game `button.view` updates |
| Physical key event path | Passed | Bridge logs showed Button 1-6 events from the real device |

## Requirements

- Node.js 24 or newer
- npm
- Bun
- Elgato Stream Deck desktop App 7.1 or newer
- Elgato Stream Deck CLI

Install the Stream Deck CLI:

```bash
npm install -g @elgato/cli@latest
```

Install root game and bridge dependencies:

```bash
bun install
```

Install plugin dependencies:

```bash
npm install --prefix elgato-kids
```

## Run the Local MVP

Start the Phaser game and WebSocket bridge:

```bash
bun run dev
```

Open the game:

```text
http://127.0.0.1:5173/
```

The bridge listens at:

```text
ws://127.0.0.1:8787
```

`127.0.0.1` is used instead of `localhost` because local machines can have stale IPv6 listeners on `localhost` during development.

## Number Train Game

The first game mode is **Number Recognition**:

1. The game chooses a number from 1 to 10.
2. The station scene always shows a train with five cars.
3. The cars have no counting labels.
4. The last car carries a number block with the target number.
5. Stream Deck Button 2-5 show shuffled number choices. The correct target number is always included.
6. The child presses the button whose number matches the block.
7. Correct answer: the selected number button turns green and the game invites Button 1 to depart.
8. Button 1 keeps the cute train art and sends the train out of the station.
9. Wrong answer: the selected number button turns red and the same round continues.

The current Phaser scene uses simple bright 2D station and train art generated in code, plus the existing cute train Stream Deck button art. This keeps the first milestone focused on game flow and hardware validation. Higher-quality sprite sheets and backgrounds can be swapped in later without changing the bridge protocol.

## Stream Deck Plugin

The plugin exposes six fixed actions:

| Stream Deck action | UUID | Slot |
| --- | --- | --- |
| Button 1 | `com.memorysaver.elgato-kids.button1` | `1` |
| Button 2 | `com.memorysaver.elgato-kids.button2` | `2` |
| Button 3 | `com.memorysaver.elgato-kids.button3` | `3` |
| Button 4 | `com.memorysaver.elgato-kids.button4` | `4` |
| Button 5 | `com.memorysaver.elgato-kids.button5` | `5` |
| Button 6 | `com.memorysaver.elgato-kids.button6` | `6` |

The bundled Mini profile lays the six actions onto the device. The Stream Deck desktop App still owns device management and profile layout; the plugin owns runtime behavior, titles, images, and key events.

## Local Bridge Protocol

The local bridge is intentionally small and engine-independent:

```text
Physical Button
  -> Stream Deck App
  -> ELGATO Kids Plugin
  -> Bun WebSocket Bridge
  -> Phaser Game
  -> Bun WebSocket Bridge
  -> Stream Deck Button Feedback
```

Plugin to game:

```json
{
  "type": "button.down",
  "slot": 3,
  "value": 3,
  "pressedAt": "2026-05-02T00:00:00.000Z"
}
```

Game to plugin:

```json
{
  "type": "button.view",
  "buttons": [
    {
      "slot": 3,
      "label": "3",
      "command": "choose-number",
      "value": 3,
      "visualState": "correct"
    }
  ]
}
```

Supported visual states are `idle`, `active`, `correct`, `wrong`, and `disabled`. Runtime answer button art uses pre-rendered high-contrast PNG labels so the numbers are easier for a young child to read on the physical keys.

## Development Commands

Run the local game and bridge:

```bash
bun run dev
```

Type-check the root game and bridge:

```bash
bun run typecheck
```

Build the Phaser game:

```bash
bun run build:game
```

Build the Stream Deck plugin:

```bash
npm run --prefix elgato-kids build
```

Validate the Stream Deck plugin:

```bash
streamdeck validate elgato-kids/com.memorysaver.elgato-kids.sdPlugin
```

Restart the plugin in Stream Deck App:

```bash
streamdeck restart com.memorysaver.elgato-kids
```

Run the plugin in watch mode:

```bash
npm run --prefix elgato-kids watch
```

## Architecture Decisions

- **Phaser for the MVP:** the first game is a 2D sprite-based number recognition game, so Phaser is a better fit than Three.js for scenes, timing, sprites, and kid-friendly feedback.
- **Bun for local orchestration:** root `bun run dev` starts both the bridge and browser game.
- **npm/Rollup stays for the plugin:** the generated Elgato SDK scaffold remains npm-based for this milestone.
- **WebSocket bridge stays local-first:** remote deployment is intentionally out of scope until the local hardware loop feels good.

## References

- [Elgato Stream Deck SDK GitHub](https://github.com/elgatosf/streamdeck)
- [Stream Deck CLI Introduction](https://docs.elgato.com/streamdeck/cli)
- [Stream Deck SDK Getting Started](https://docs.elgato.com/streamdeck/sdk/introduction/getting-started)
- [Phaser](https://phaser.io/)
- [Bun](https://bun.sh/)
