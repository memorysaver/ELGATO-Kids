import streamDeck from "@elgato/streamdeck";
import type { KeyAction } from "@elgato/streamdeck";
import WebSocket from "ws";

import type { BridgeMessage, KidsButtonKeyEvent, KidsButtonSlot, KidsButtonViewState } from "./types";

type ButtonRegistration = {
	slot: KidsButtonSlot;
	action: KeyAction;
	applyView: (view: KidsButtonViewState) => Promise<void>;
};

export interface GameBridge {
	registerAction(slot: KidsButtonSlot, action: KeyAction, applyView: (view: KidsButtonViewState) => Promise<void>): void;
	unregisterAction(actionId: string): void;
	emitKeyDown(event: KidsButtonKeyEvent): Promise<void>;
}

class WebSocketGameBridge implements GameBridge {
	private readonly url = process.env.ELGATO_KIDS_BRIDGE_URL ?? "ws://127.0.0.1:8787";
	private readonly actions = new Map<string, ButtonRegistration>();
	private socket?: WebSocket;
	private reconnectTimer?: ReturnType<typeof setTimeout>;

	constructor() {
		this.connect();
	}

	registerAction(slot: KidsButtonSlot, action: KeyAction, applyView: (view: KidsButtonViewState) => Promise<void>): void {
		this.actions.set(action.id, { slot, action, applyView });
	}

	unregisterAction(actionId: string): void {
		this.actions.delete(actionId);
	}

	async emitKeyDown(event: KidsButtonKeyEvent): Promise<void> {
		this.send(event);
		streamDeck.logger.info(`Kids Button ${event.slot} pressed: ${JSON.stringify(event)}`);
	}

	private connect(): void {
		if (this.socket?.readyState === WebSocket.OPEN || this.socket?.readyState === WebSocket.CONNECTING) {
			return;
		}

		this.socket = new WebSocket(this.url);
		this.socket.on("open", () => {
			streamDeck.logger.info(`Connected to ELGATO Kids bridge at ${this.url}`);
			this.send({ type: "hello", role: "plugin" });
		});
		this.socket.on("message", (rawMessage) => {
			void this.handleMessage(String(rawMessage));
		});
		this.socket.on("close", () => {
			streamDeck.logger.warn("ELGATO Kids bridge disconnected; retrying.");
			this.scheduleReconnect();
		});
		this.socket.on("error", (error) => {
			streamDeck.logger.warn(`ELGATO Kids bridge error: ${error.message}`);
			this.socket?.close();
		});
	}

	private send(message: BridgeMessage): void {
		if (this.socket?.readyState !== WebSocket.OPEN) {
			this.connect();
			return;
		}

		this.socket.send(JSON.stringify(message));
	}

	private async handleMessage(rawMessage: string): Promise<void> {
		const message = JSON.parse(rawMessage) as BridgeMessage;
		if (message.type !== "button.view") {
			return;
		}

		for (const view of message.buttons) {
			for (const registration of this.actions.values()) {
				if (registration.slot === view.slot) {
					await registration.applyView(view);
				}
			}
		}
	}

	private scheduleReconnect(): void {
		if (this.reconnectTimer !== undefined) {
			return;
		}

		this.reconnectTimer = setTimeout(() => {
			this.reconnectTimer = undefined;
			this.connect();
		}, 1000);
	}
}

export const gameBridge: GameBridge = new WebSocketGameBridge();
