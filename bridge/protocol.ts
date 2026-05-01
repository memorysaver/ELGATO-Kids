export type BridgeRole = "game" | "plugin";

export type KidsButtonSlot = 1 | 2 | 3 | 4 | 5 | 6;

export type KidsButtonCommand = "choose-number" | "depart-train" | "noop";

export type KidsButtonVisualState = "idle" | "active" | "correct" | "wrong" | "disabled";

export type BridgeHelloMessage = {
	type: "hello";
	role: BridgeRole;
};

export type ButtonDownMessage = {
	type: "button.down";
	slot: KidsButtonSlot;
	value?: number | string;
	pressedAt: string;
};

export type ButtonViewState = {
	slot: KidsButtonSlot;
	label: string;
	command: KidsButtonCommand;
	value?: number | string;
	visualState: KidsButtonVisualState;
};

export type ButtonViewMessage = {
	type: "button.view";
	buttons: ButtonViewState[];
};

export type BridgeStatusMessage = {
	type: "bridge.status";
	plugins: number;
	games: number;
};

export type BridgeMessage = BridgeHelloMessage | ButtonDownMessage | ButtonViewMessage | BridgeStatusMessage;
