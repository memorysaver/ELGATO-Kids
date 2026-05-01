export type KidsButtonSlot = 1 | 2 | 3 | 4 | 5 | 6;

export type KidsButtonCommand = "choose-number" | "depart-train" | "noop";

export type KidsButtonVisualState = "idle" | "active" | "correct" | "wrong" | "disabled";

export type KidsButtonViewState = {
	slot: KidsButtonSlot;
	label: string;
	command: KidsButtonCommand;
	value?: number | string;
	visualState: KidsButtonVisualState;
};

export type KidsButtonKeyEvent = {
	type: "button.down";
	slot: KidsButtonSlot;
	value?: number | string;
	pressedAt: string;
};

export type KidsButtonViewMessage = {
	type: "button.view";
	buttons: KidsButtonViewState[];
};

export type BridgeHelloMessage = {
	type: "hello";
	role: "plugin";
};

export type BridgeStatusMessage = {
	type: "bridge.status";
	plugins: number;
	games: number;
};

export type BridgeMessage = BridgeHelloMessage | KidsButtonKeyEvent | KidsButtonViewMessage | BridgeStatusMessage;

export type KidsButtonSettings = {
	pressCount?: number;
	lastPressedAt?: string;
	view?: KidsButtonViewState;
};
