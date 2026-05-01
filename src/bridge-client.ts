import type { BridgeMessage, ButtonDownMessage, ButtonViewMessage } from "../bridge/protocol";

type ButtonDownHandler = (message: ButtonDownMessage) => void;
type StatusHandler = (message: BridgeMessage) => void;

export class GameBridgeClient {
	private socket?: WebSocket;
	private reconnectTimer?: number;
	private readonly pendingMessages: BridgeMessage[] = [];
	private readonly buttonDownHandlers = new Set<ButtonDownHandler>();
	private readonly statusHandlers = new Set<StatusHandler>();

	constructor(private readonly url = "ws://127.0.0.1:8787") {}

	connect(): void {
		this.socket = new WebSocket(this.url);

		this.socket.addEventListener("open", () => {
			this.send({ type: "hello", role: "game" });
			this.flushPendingMessages();
		});

		this.socket.addEventListener("message", (event) => {
			this.handleMessage(event.data);
		});

		this.socket.addEventListener("close", () => {
			this.scheduleReconnect();
		});

		this.socket.addEventListener("error", () => {
			this.socket?.close();
		});
	}

	onButtonDown(handler: ButtonDownHandler): void {
		this.buttonDownHandlers.add(handler);
	}

	onStatus(handler: StatusHandler): void {
		this.statusHandlers.add(handler);
	}

	sendButtonView(message: ButtonViewMessage): void {
		this.send(message);
	}

	private send(message: BridgeMessage): void {
		if (this.socket?.readyState === WebSocket.OPEN) {
			this.socket.send(JSON.stringify(message));
			return;
		}

		if (message.type !== "hello") {
			this.pendingMessages.push(message);
		}
	}

	private flushPendingMessages(): void {
		while (this.pendingMessages.length > 0) {
			const message = this.pendingMessages.shift();
			if (message) {
				this.send(message);
			}
		}
	}

	private handleMessage(rawMessage: string): void {
		const message = JSON.parse(rawMessage) as BridgeMessage;
		if (message.type === "button.down") {
			for (const handler of this.buttonDownHandlers) {
				handler(message);
			}
			return;
		}

		for (const handler of this.statusHandlers) {
			handler(message);
		}
	}

	private scheduleReconnect(): void {
		if (this.reconnectTimer !== undefined) {
			return;
		}

		this.reconnectTimer = window.setTimeout(() => {
			this.reconnectTimer = undefined;
			this.connect();
		}, 1000);
	}
}
