export type KidsButtonSlot = 1 | 2 | 3 | 4 | 5 | 6;

export type KidsButtonCommand = "choose-number" | "noop";

export type KidsButtonVisualState = "idle" | "active" | "correct" | "wrong" | "disabled";

export type KidsButtonViewState = {
	slot: KidsButtonSlot;
	label: string;
	command: KidsButtonCommand;
	value?: number | string;
	visualState: KidsButtonVisualState;
};

export type KidsButtonKeyEvent = {
	type: "kids-button.keyDown";
	slot: KidsButtonSlot;
	command: KidsButtonCommand;
	value?: number | string;
	visualState: KidsButtonVisualState;
	pressedAt: string;
};

export type KidsButtonSettings = {
	pressCount?: number;
	lastPressedAt?: string;
	view?: KidsButtonViewState;
};
