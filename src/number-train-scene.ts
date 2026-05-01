import Phaser from "phaser";

import { GameBridgeClient } from "./bridge-client";
import type { ButtonDownMessage, ButtonViewMessage, KidsButtonSlot } from "../bridge/protocol";

type RoundState = "answering" | "ready-to-depart" | "celebrating";

const SLOTS: KidsButtonSlot[] = [1, 2, 3, 4, 5, 6];
const ANSWER_SLOTS: KidsButtonSlot[] = [2, 3, 4, 5];

export class NumberTrainScene extends Phaser.Scene {
	private bridge!: GameBridgeClient;
	private targetCount = 1;
	private roundState: RoundState = "answering";
	private answerValues = new Map<KidsButtonSlot, number>();
	private cars: Phaser.GameObjects.Container[] = [];
	private promptText!: Phaser.GameObjects.Text;
	private statusText!: Phaser.GameObjects.Text;
	private bridgeText!: Phaser.GameObjects.Text;
	private trainGroup!: Phaser.GameObjects.Container;
	private trainX = 0;

	constructor() {
		super("number-train");
	}

	create(): void {
		this.createTextures();
		this.createStation();
		this.createHud();
		this.createBridge();
		this.startRound();
	}

	private createBridge(): void {
		this.bridge = new GameBridgeClient();
		this.bridge.onButtonDown((message) => this.handleButtonDown(message));
		this.bridge.onStatus((message) => {
			if (message.type === "bridge.status") {
				this.bridgeText.setText(`Bridge: ${message.plugins} plugin, ${message.games} game`);
			}
		});
		this.bridge.connect();
	}

	private createHud(): void {
		this.promptText = this.add.text(640, 58, "", {
			fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
			fontSize: "54px",
			color: "#13315c"
		}).setOrigin(0.5);

		this.statusText = this.add.text(640, 132, "", {
			fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
			fontSize: "36px",
			color: "#216869"
		}).setOrigin(0.5);

		this.bridgeText = this.add.text(28, 674, "Bridge: connecting", {
			fontFamily: "Arial, sans-serif",
			fontSize: "22px",
			color: "#244057"
		});
	}

	private createStation(): void {
		this.add.rectangle(640, 360, 1280, 720, 0x8dd7ff);
		this.add.circle(1110, 92, 58, 0xffd166);
		this.add.rectangle(640, 602, 1280, 236, 0x8fcf8f);
		this.add.rectangle(640, 545, 1280, 40, 0x6b7f82);
		this.add.rectangle(640, 582, 1280, 12, 0x404b4d);

		for (let x = 80; x < 1280; x += 120) {
			this.add.rectangle(x, 560, 70, 12, 0x3d2b1f);
		}

		this.add.rectangle(642, 328, 450, 185, 0xfff1c2).setStrokeStyle(6, 0xd1904f);
		this.add.triangle(642, 198, 374, 287, 910, 287, 642, 166, 0xe56b6f);
		this.add.rectangle(510, 338, 88, 118, 0x8ecae6).setStrokeStyle(5, 0x2d6a8e);
		this.add.rectangle(646, 357, 122, 146, 0xc78249).setStrokeStyle(5, 0x7f4f24);
		this.add.rectangle(777, 338, 88, 118, 0x8ecae6).setStrokeStyle(5, 0x2d6a8e);
		this.add.text(640, 256, "Number Station", {
			fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
			fontSize: "34px",
			color: "#5a3e2b"
		}).setOrigin(0.5);
	}

	private createTextures(): void {
		this.createEngineTexture();
		this.createCarTexture();
	}

	private createEngineTexture(): void {
		const graphics = this.make.graphics({ x: 0, y: 0 });
		graphics.fillStyle(0xef476f);
		graphics.fillRoundedRect(12, 42, 150, 68, 18);
		graphics.fillStyle(0xffd166);
		graphics.fillRoundedRect(72, 16, 70, 58, 14);
		graphics.fillStyle(0x118ab2);
		graphics.fillRoundedRect(86, 28, 34, 28, 8);
		graphics.fillStyle(0x073b4c);
		graphics.fillRect(38, 20, 28, 30);
		graphics.fillStyle(0x2a2d34);
		graphics.fillCircle(48, 112, 20);
		graphics.fillCircle(128, 112, 20);
		graphics.fillStyle(0xffffff);
		graphics.fillCircle(48, 112, 9);
		graphics.fillCircle(128, 112, 9);
		graphics.generateTexture("engine", 178, 138);
		graphics.destroy();
	}

	private createCarTexture(): void {
		const graphics = this.make.graphics({ x: 0, y: 0 });
		graphics.fillStyle(0x06d6a0);
		graphics.fillRoundedRect(10, 34, 132, 70, 16);
		graphics.fillStyle(0xfefae0);
		graphics.fillRoundedRect(32, 48, 38, 28, 8);
		graphics.fillRoundedRect(84, 48, 38, 28, 8);
		graphics.fillStyle(0x2a2d34);
		graphics.fillCircle(38, 108, 17);
		graphics.fillCircle(114, 108, 17);
		graphics.fillStyle(0xffffff);
		graphics.fillCircle(38, 108, 7);
		graphics.fillCircle(114, 108, 7);
		graphics.generateTexture("car", 154, 132);
		graphics.destroy();
	}

	private startRound(): void {
		this.roundState = "answering";
		this.targetCount = Phaser.Math.Between(1, 6);
		this.answerValues = this.createAnswerValues(this.targetCount);
		this.promptText.setText("How many cars?");
		this.statusText.setText("Pick the matching number.");
		this.drawTrain(this.targetCount, false);
		this.sendIdleButtons();
	}

	private drawTrain(carCount: number, hiddenCars: boolean): void {
		this.trainGroup?.destroy(true);
		this.trainGroup = this.add.container(156, 433);
		this.trainX = this.trainGroup.x;

		const engine = this.add.image(0, 0, "engine").setOrigin(0, 0.5);
		this.trainGroup.add(engine);
		this.cars = [];

		for (let index = 0; index < carCount; index += 1) {
			const car = this.add.container(174 + index * 144, 0);
			car.add(this.add.image(0, 0, "car").setOrigin(0, 0.5));
			car.add(this.add.text(74, -4, String(index + 1), {
				fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
				fontSize: "44px",
				color: "#073b4c"
			}).setOrigin(0.5));
			car.setAlpha(hiddenCars ? 0 : 1);
			this.trainGroup.add(car);
			this.cars.push(car);
		}
	}

	private handleButtonDown(message: ButtonDownMessage): void {
		if (message.slot === 1) {
			this.departTrain();
			return;
		}

		if (this.roundState !== "answering" || !ANSWER_SLOTS.includes(message.slot)) {
			return;
		}

		const answer = this.answerValues.get(message.slot);
		if (answer === this.targetCount) {
			this.handleCorrectAnswer(message.slot);
			return;
		}

		this.handleWrongAnswer(message.slot);
	}

	private handleCorrectAnswer(slot: KidsButtonSlot): void {
		this.roundState = "ready-to-depart";
		this.statusText.setText("Yes! Press GO to depart!");
		this.bridge.sendButtonView(this.createButtonView("idle", slot, "correct"));
	}

	private handleWrongAnswer(slot: KidsButtonSlot): void {
		this.statusText.setText("Try again. Count each car.");
		this.bridge.sendButtonView(this.createButtonView("idle", slot, "wrong"));
		this.time.delayedCall(900, () => {
			if (this.roundState === "answering") {
				this.statusText.setText("Pick the matching number.");
				this.sendIdleButtons();
			}
		});
	}

	private departTrain(): void {
		if (this.roundState === "celebrating") {
			return;
		}

		this.roundState = "celebrating";
		this.statusText.setText("All aboard!");
		this.bridge.sendButtonView(this.createButtonView("disabled", 1, "active"));
		this.animateCelebration();
	}

	private animateCelebration(): void {
		for (const [index, car] of this.cars.entries()) {
			this.tweens.add({
				targets: car,
				alpha: 1,
				y: -18,
				duration: 260,
				delay: index * 180,
				yoyo: true,
				ease: "Sine.easeOut"
			});
		}

		this.tweens.add({
			targets: this.trainGroup,
			x: -this.getTrainWidth(this.targetCount) - 80,
			duration: 1800,
			delay: 700,
			ease: "Sine.easeInOut",
			onComplete: () => {
				this.time.delayedCall(450, () => this.startRound());
			}
		});
	}

	private sendIdleButtons(): void {
		this.bridge.sendButtonView(this.createButtonView("idle"));
	}

	private createButtonView(
		defaultState: "idle" | "disabled",
		highlightedSlot?: KidsButtonSlot,
		highlightedState?: "correct" | "wrong" | "active"
	): ButtonViewMessage {
		return {
			type: "button.view",
			buttons: SLOTS.map((slot) => this.createButton(slot, defaultState, highlightedSlot, highlightedState))
		};
	}

	private createButton(
		slot: KidsButtonSlot,
		defaultState: "idle" | "disabled",
		highlightedSlot?: KidsButtonSlot,
		highlightedState?: "correct" | "wrong" | "active"
	): ButtonViewMessage["buttons"][number] {
		if (slot === 1) {
			return {
				slot,
				label: "GO",
				command: "depart-train",
				value: "depart",
				visualState: slot === highlightedSlot && highlightedState ? highlightedState : defaultState
			};
		}

		if (ANSWER_SLOTS.includes(slot)) {
			const value = this.answerValues.get(slot) ?? slot;
			return {
				slot,
				label: String(value),
				command: defaultState === "disabled" ? "noop" : "choose-number",
				value,
				visualState: slot === highlightedSlot && highlightedState ? highlightedState : defaultState
			};
		}

		return {
			slot,
			label: "",
			command: "noop",
			visualState: "disabled"
		};
	}

	private createAnswerValues(targetCount: number): Map<KidsButtonSlot, number> {
		const values = new Set<number>([targetCount]);
		while (values.size < ANSWER_SLOTS.length) {
			values.add(Phaser.Math.Between(1, 6));
		}

		const shuffled = Phaser.Utils.Array.Shuffle([...values]);
		return new Map(ANSWER_SLOTS.map((slot, index) => [slot, shuffled[index]]));
	}

	private getTrainWidth(carCount: number): number {
		return 178 + carCount * 144;
	}
}
