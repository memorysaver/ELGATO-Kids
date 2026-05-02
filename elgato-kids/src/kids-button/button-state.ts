import type { KeyAction } from "@elgato/streamdeck";

import type { KidsButtonSlot, KidsButtonViewState } from "./types";

const DEFAULT_BUTTONS = new Map<KidsButtonSlot, KidsButtonViewState>([
	[1, createTrainButton()],
	[2, createNumberButton(2)],
	[3, createNumberButton(3)],
	[4, createNumberButton(4)],
	[5, createNumberButton(5)],
	[6, createNumberButton(6)]
]);

export function getDefaultButtonView(slot: KidsButtonSlot): KidsButtonViewState {
	return { ...DEFAULT_BUTTONS.get(slot)! };
}

export async function renderButton(action: KeyAction, view: KidsButtonViewState): Promise<void> {
	await action.setImage(getButtonImage(view));
	await action.setTitle("");
}

export async function animateButtonPress(action: KeyAction, view: KidsButtonViewState): Promise<void> {
	if (view.slot !== 1) {
		return;
	}

	for (const frame of TRAIN_IDLE_FRAMES) {
		await action.setImage(frame);
		await sleep(140);
	}
}

export async function animateButtonIdleBlink(action: KeyAction, view: KidsButtonViewState): Promise<void> {
	if (view.slot !== 1) {
		return;
	}

	await action.setImage(TRAIN_IDLE_FRAMES[0]);
	await sleep(100);
	await action.setImage(TRAIN_IDLE_FRAMES[3]);
	await sleep(160);
	await action.setImage(TRAIN_IDLE_FRAMES[0]);
}

const TRAIN_IDLE_FRAMES = [
	"imgs/actions/cute-train/idle-1.png",
	"imgs/actions/cute-train/idle-2.png",
	"imgs/actions/cute-train/idle-3.png",
	"imgs/actions/cute-train/idle-4.png"
];

function createTrainButton(): KidsButtonViewState {
	return {
		slot: 1,
		label: "GO",
		command: "depart-train",
		value: "depart",
		visualState: "idle"
	};
}

function createNumberButton(slot: KidsButtonSlot): KidsButtonViewState {
	return {
		slot,
		label: `${slot}`,
		command: "choose-number",
		value: slot,
		visualState: "idle"
	};
}

function getButtonImage(view: KidsButtonViewState): string {
	if (view.slot === 1) {
		return TRAIN_IDLE_FRAMES[0];
	}

	const label = normalizeImageLabel(view.label);
	return `imgs/actions/kids-button/${view.visualState}-${label}.png`;
}

function normalizeImageLabel(label: string): string {
	if (["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "GO"].includes(label)) {
		return label;
	}

	return "blank";
}

function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => {
		setTimeout(resolve, ms);
	});
}
