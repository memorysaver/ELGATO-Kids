import { action, KeyDownEvent, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";

import { getDefaultButtonView, renderButton } from "../kids-button/button-state";
import { gameBridge } from "../kids-button/game-bridge";
import type { KidsButtonSettings, KidsButtonSlot, KidsButtonViewState } from "../kids-button/types";

abstract class KidsButtonAction extends SingletonAction<KidsButtonSettings> {
	constructor(private readonly slot: KidsButtonSlot) {
		super();
	}

	override async onWillAppear(ev: WillAppearEvent<KidsButtonSettings>): Promise<void> {
		if (ev.action.isKey()) {
			await renderButton(ev.action, this.getView(ev.payload.settings));
		}
	}

	override async onKeyDown(ev: KeyDownEvent<KidsButtonSettings>): Promise<void> {
		const view = this.getView(ev.payload.settings);
		const pressedAt = new Date().toISOString();
		const settings: KidsButtonSettings = {
			...ev.payload.settings,
			pressCount: (ev.payload.settings.pressCount ?? 0) + 1,
			lastPressedAt: pressedAt,
			view
		};

		await ev.action.setSettings(settings);
		await renderButton(ev.action, view);
		await gameBridge.emitKeyDown({
			type: "kids-button.keyDown",
			slot: this.slot,
			command: view.command,
			value: view.value,
			visualState: view.visualState,
			pressedAt
		});
	}

	private getView(settings: KidsButtonSettings): KidsButtonViewState {
		if (settings.view?.slot === this.slot) {
			return settings.view;
		}

		return getDefaultButtonView(this.slot);
	}
}

@action({ UUID: "com.memorysaver.elgato-kids.button1" })
export class KidsButton1 extends KidsButtonAction {
	constructor() {
		super(1);
	}
}

@action({ UUID: "com.memorysaver.elgato-kids.button2" })
export class KidsButton2 extends KidsButtonAction {
	constructor() {
		super(2);
	}
}

@action({ UUID: "com.memorysaver.elgato-kids.button3" })
export class KidsButton3 extends KidsButtonAction {
	constructor() {
		super(3);
	}
}

@action({ UUID: "com.memorysaver.elgato-kids.button4" })
export class KidsButton4 extends KidsButtonAction {
	constructor() {
		super(4);
	}
}

@action({ UUID: "com.memorysaver.elgato-kids.button5" })
export class KidsButton5 extends KidsButtonAction {
	constructor() {
		super(5);
	}
}

@action({ UUID: "com.memorysaver.elgato-kids.button6" })
export class KidsButton6 extends KidsButtonAction {
	constructor() {
		super(6);
	}
}
