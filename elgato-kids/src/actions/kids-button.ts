import { action, KeyAction, KeyDownEvent, SingletonAction, WillAppearEvent, WillDisappearEvent } from "@elgato/streamdeck";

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
		const action = ev.action;
		if (action.isKey()) {
			const view = this.getView(ev.payload.settings);
			gameBridge.registerAction(this.slot, action, async (nextView) => {
				await this.applyView(action, ev.payload.settings, nextView);
			});
			await renderButton(action, view);
			this.startIdleLoop(action, view);
		}
	}

	override onWillDisappear(ev: WillDisappearEvent<KidsButtonSettings>): void {
		this.stopIdleLoop(ev.action.id);
		gameBridge.unregisterAction(ev.action.id);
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
			type: "button.down",
			slot: this.slot,
			value: view.value,
			pressedAt
		});
	}

	private getView(settings: KidsButtonSettings): KidsButtonViewState {
		if (this.slot === 1) {
			return getDefaultButtonView(1);
		}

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
			this.runIdleBlink(action, view);
		}, 3000);

		this.idleLoops.set(action.id, timer);
		this.runIdleBlink(action, view);
	}

	private runIdleBlink(action: KeyDownEvent<KidsButtonSettings>["action"], view: KidsButtonViewState): void {
		if (this.idleLoopBusy.has(action.id)) {
			return;
		}

		this.idleLoopBusy.add(action.id);
		void animateButtonIdleBlink(action, view).finally(() => {
			this.idleLoopBusy.delete(action.id);
		});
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

	private async applyView(
		action: KeyAction<KidsButtonSettings>,
		settings: KidsButtonSettings,
		view: KidsButtonViewState
	): Promise<void> {
		if (view.slot === 1) {
			const trainView = getDefaultButtonView(1);
			await action.setSettings({ ...settings, view: trainView });
			if (!this.idleLoops.has(action.id)) {
				await renderButton(action, trainView);
				this.startIdleLoop(action, trainView);
			}
			return;
		}

		this.stopIdleLoop(action.id);
		await action.setSettings({ ...settings, view });
		await renderButton(action, view);
		this.startIdleLoop(action, view);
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
