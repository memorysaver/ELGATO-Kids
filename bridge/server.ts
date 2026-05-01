import type { BridgeMessage, BridgeRole } from "./protocol";

type SocketData = {
	role?: BridgeRole;
};

const clients = new Set<Bun.ServerWebSocket<SocketData>>();
const port = Number(process.env.ELGATO_KIDS_BRIDGE_PORT ?? 8787);
const hostname = process.env.ELGATO_KIDS_BRIDGE_HOST ?? "127.0.0.1";

const server = Bun.serve<SocketData>({
	port,
	hostname,
	fetch(request, server) {
		if (server.upgrade(request, { data: {} })) {
			return undefined;
		}

		return new Response("ELGATO Kids WebSocket bridge is running.\n", {
			headers: { "content-type": "text/plain" }
		});
	},
	websocket: {
		open(socket) {
			clients.add(socket);
			logStatus("client connected");
		},
		message(socket, rawMessage) {
			const message = parseMessage(rawMessage);
			if (!message) {
				return;
			}

			if (message.type === "hello") {
				socket.data.role = message.role;
				logStatus(`${message.role} registered`);
				broadcastStatus();
				return;
			}

			if (message.type === "button.down") {
				console.log(`[bridge] button ${message.slot} down`);
				broadcastTo("game", message, socket);
				return;
			}

			if (message.type === "button.view") {
				console.log(`[bridge] button view update for ${message.buttons.length} button(s)`);
				broadcastTo("plugin", message, socket);
			}
		},
		close(socket) {
			clients.delete(socket);
			logStatus("client disconnected");
			broadcastStatus();
		}
	}
});

console.log(`[bridge] ELGATO Kids bridge listening on ws://${hostname}:${server.port}`);

function parseMessage(rawMessage: string | Buffer): BridgeMessage | undefined {
	try {
		return JSON.parse(String(rawMessage)) as BridgeMessage;
	} catch (error) {
		console.warn("[bridge] ignored invalid JSON message", error);
		return undefined;
	}
}

function broadcastTo(role: BridgeRole, message: BridgeMessage, sender: Bun.ServerWebSocket<SocketData>): void {
	const payload = JSON.stringify(message);
	for (const client of clients) {
		if (client !== sender && client.data.role === role) {
			client.send(payload);
		}
	}
}

function broadcastStatus(): void {
	const status = JSON.stringify({
		type: "bridge.status",
		plugins: countRole("plugin"),
		games: countRole("game")
	} satisfies BridgeMessage);

	for (const client of clients) {
		client.send(status);
	}
}

function countRole(role: BridgeRole): number {
	let count = 0;
	for (const client of clients) {
		if (client.data.role === role) {
			count += 1;
		}
	}
	return count;
}

function logStatus(event: string): void {
	console.log(`[bridge] ${event}: ${countRole("plugin")} plugin(s), ${countRole("game")} game(s)`);
}
