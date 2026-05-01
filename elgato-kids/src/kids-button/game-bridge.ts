import streamDeck from "@elgato/streamdeck";

import type { KidsButtonKeyEvent } from "./types";

export interface GameBridge {
	emitKeyDown(event: KidsButtonKeyEvent): Promise<void>;
}

class StubGameBridge implements GameBridge {
	async emitKeyDown(event: KidsButtonKeyEvent): Promise<void> {
		streamDeck.logger.info(`Kids Button ${event.slot} pressed: ${JSON.stringify(event)}`);
	}
}

export const gameBridge: GameBridge = new StubGameBridge();
