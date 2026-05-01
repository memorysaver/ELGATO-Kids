import { action, KeyDownEvent, SingletonAction, WillAppearEvent, WillDisappearEvent } from "@elgato/streamdeck";

import { animateButtonIdleBlink, animateButtonPress, getDefaultButtonView, renderButton } from "../kids-button/button-state";
import { gameBridge } from "../kids-button/game-bridge";
import type { KidsButtonSettings, KidsButtonSlot, KidsButtonViewState } from "../kids-button/types";

abstract class KidsButtonAction extends SingletonAction<KidsButtonSettings> {
	private readonly idleLoops = new Map<string, ReturnType<typeof setInterval>>();
	private readonly idleLoopBusy = new Set<string>();

	constructor(private readonly slot: KidsButtonSlot) {
		super();
	}

	override async onWillAppear(ev: WillAppearEvent<KidsButtonSettings>): Promise<void> {
		if (ev.action.isKey()) {
			const view = this.getView(ev.payload.settings);
			await renderButton(ev.action, view);
			this.startIdleLoop(ev.action, view);
		}
	}

	override onWillDisappear(ev: WillDisappearEvent<KidsButtonSettings>): void {
		this.stopIdleLoop(ev.action.id);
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

		this.stopIdleLoop(ev.action.id);
		await ev.action.setSettings(settings);
		await animateButtonPress(ev.action, view);
		await renderButton(ev.action, view);
		this.startIdleLoop(ev.action, view);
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

	private startIdleLoop(action: KeyDownEvent<KidsButtonSettings>["action"], view: KidsButtonViewState): void {
		if (view.slot !== 1 || this.idleLoops.has(action.id)) {
			return;
		}

		const timer = setInterval(() => {
			if (this.idleLoopBusy.has(action.id)) {
				return;
			}

			this.idleLoopBusy.add(action.id);
			void animateButtonIdleBlink(action, view).finally(() => {
				this.idleLoopBusy.delete(action.id);
			});
		}, 3000);

		this.idleLoops.set(action.id, timer);
	}

	private stopIdleLoop(actionId: string): void {
		const timer = this.idleLoops.get(actionId);
		if (timer === undefined) {
			return;
		}

		clearInterval(timer);
		this.idleLoops.delete(actionId);
		this.idleLoopBusy.delete(actionId);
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
