import type { KeyAction } from "@elgato/streamdeck";

import type { KidsButtonSlot, KidsButtonViewState } from "./types";

const DEFAULT_BUTTONS = new Map<KidsButtonSlot, KidsButtonViewState>([
	[1, createNumberButton(1)],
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
	await action.setTitle(view.label);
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
