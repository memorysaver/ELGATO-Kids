import Phaser from "phaser";

import { GameBridgeClient } from "./bridge-client";
import type { ButtonDownMessage, ButtonViewMessage, KidsButtonSlot } from "../bridge/protocol";

type RoundState = "answering" | "ready-to-depart" | "celebrating";

const SLOTS: KidsButtonSlot[] = [1, 2, 3, 4, 5, 6];
const ANSWER_SLOTS: KidsButtonSlot[] = [2, 3, 4, 5];
const TRAIN_CAR_COUNT = 5;

export class NumberTrainScene extends Phaser.Scene {
	private bridge!: GameBridgeClient;
	private targetNumber = 1;
	private roundState: RoundState = "answering";
	private answerValues = new Map<KidsButtonSlot, number>();
	private cars: Phaser.GameObjects.Container[] = [];
	private numberBlock!: Phaser.GameObjects.Container;
	private promptText!: Phaser.GameObjects.Text;
	private bridgeText!: Phaser.GameObjects.Text;
	private trainGroup!: Phaser.GameObjects.Container;
	private trainX = 0;
	private sunFace!: Phaser.GameObjects.Container;
	private sunMouth!: Phaser.GameObjects.Text;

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

		this.bridgeText = this.add.text(28, 674, "Bridge: connecting", {
			fontFamily: "Arial, sans-serif",
			fontSize: "22px",
			color: "#244057"
		});
	}

	private createStation(): void {
		this.add.rectangle(640, 360, 1280, 720, 0x8dd7ff);
		this.createSunFace();
		this.add.rectangle(640, 602, 1280, 236, 0x8fcf8f);
		this.add.rectangle(640, 545, 1280, 40, 0x6b7f82);
		this.add.rectangle(640, 582, 1280, 12, 0x404b4d);

		for (let x = 80; x < 1280; x += 120) {
			this.add.rectangle(x, 560, 70, 12, 0x3d2b1f);
		}

		this.add.rectangle(640, 340, 470, 230, 0xfff1c2).setStrokeStyle(6, 0xd1904f);
		const roof = this.add.graphics();
		roof.fillStyle(0xe56b6f);
		roof.lineStyle(6, 0x9d4c4f);
		roof.beginPath();
		roof.moveTo(355, 224);
		roof.lineTo(925, 224);
		roof.lineTo(850, 154);
		roof.lineTo(430, 154);
		roof.closePath();
		roof.fillPath();
		roof.strokePath();
		this.add.rectangle(640, 224, 540, 18, 0xd1904f);
		this.add.rectangle(640, 266, 390, 38, 0xfff7d6).setStrokeStyle(4, 0xd1904f);
		this.add.text(640, 266, "Number Station", {
			fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
			fontSize: "29px",
			color: "#5a3e2b"
		}).setOrigin(0.5);
		this.add.rectangle(500, 346, 88, 86, 0x8ecae6).setStrokeStyle(5, 0x2d6a8e);
		this.add.rectangle(780, 346, 88, 86, 0x8ecae6).setStrokeStyle(5, 0x2d6a8e);
		this.add.rectangle(500, 346, 6, 78, 0x2d6a8e);
		this.add.rectangle(780, 346, 6, 78, 0x2d6a8e);
		this.add.rectangle(640, 382, 116, 124, 0xc78249).setStrokeStyle(5, 0x7f4f24);
		this.add.circle(676, 382, 6, 0xfff1c2);
		this.add.rectangle(640, 444, 450, 12, 0xd1904f);
	}

	private createSunFace(): void {
		this.sunFace = this.add.container(1110, 112);
		this.sunFace.add(this.add.circle(0, 0, 58, 0xffd166));
		this.sunFace.add(this.add.circle(-20, -12, 7, 0x5a3e2b));
		this.sunFace.add(this.add.circle(20, -12, 7, 0x5a3e2b));
		this.sunMouth = this.add.text(0, 16, "-", {
			fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
			fontSize: "46px",
			color: "#5a3e2b"
		}).setOrigin(0.5);
		this.sunFace.add(this.sunMouth);
		this.setSunMood("neutral");
	}

	private setSunMood(mood: "neutral" | "happy" | "sad"): void {
		if (mood === "happy") {
			this.sunMouth.setText(")");
			this.sunMouth.setAngle(90);
			this.sunMouth.setPosition(0, 16);
		} else if (mood === "sad") {
			this.sunMouth.setText("(");
			this.sunMouth.setAngle(90);
			this.sunMouth.setPosition(0, 22);
		} else {
			this.sunMouth.setText("-");
			this.sunMouth.setAngle(0);
			this.sunMouth.setPosition(0, 16);
		}
	}

	private createTextures(): void {
		this.createEngineTexture();
		this.createCarTexture();
		this.createNumberBlockTexture();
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

	private createNumberBlockTexture(): void {
		const graphics = this.make.graphics({ x: 0, y: 0 });
		graphics.fillStyle(0x8e7dff);
		graphics.fillRoundedRect(0, 0, 104, 92, 16);
		graphics.lineStyle(6, 0x111111);
		graphics.strokeRoundedRect(0, 0, 104, 92, 16);
		graphics.fillStyle(0xffffff);
		graphics.fillCircle(22, 20, 7);
		graphics.fillCircle(82, 20, 7);
		graphics.generateTexture("number-block", 104, 92);
		graphics.destroy();
	}

	private startRound(): void {
		this.roundState = "answering";
		this.targetNumber = Phaser.Math.Between(1, 10);
		this.answerValues = this.createAnswerValues(this.targetNumber);
		this.promptText.setText("Which number?");
		this.setSunMood("neutral");
		this.drawTrain();
		this.sendIdleButtons();
	}

	private drawTrain(): void {
		this.trainGroup?.destroy(true);
		this.trainGroup = this.add.container(156, 433);
		this.trainX = this.trainGroup.x;

		const couplers = this.add.graphics();
		couplers.fillStyle(0x2a2d34);
		couplers.fillRoundedRect(158, 28, 34, 10, 5);
		couplers.fillCircle(164, 33, 7);
		couplers.fillCircle(188, 33, 7);
		for (let index = 0; index < TRAIN_CAR_COUNT - 1; index += 1) {
			const couplerX = 174 + index * 144 + 134;
			couplers.fillRoundedRect(couplerX, 28, 32, 10, 5);
			couplers.fillCircle(couplerX + 6, 33, 7);
			couplers.fillCircle(couplerX + 26, 33, 7);
		}
		this.trainGroup.add(couplers);

		const engine = this.add.image(0, 0, "engine").setOrigin(0, 0.5);
		this.trainGroup.add(engine);
		this.cars = [];

		for (let index = 0; index < TRAIN_CAR_COUNT; index += 1) {
			const car = this.add.container(174 + index * 144, 0);
			car.add(this.add.image(0, 0, "car").setOrigin(0, 0.5));
			this.trainGroup.add(car);
			this.cars.push(car);
		}

		this.numberBlock = this.add.container(174 + (TRAIN_CAR_COUNT - 1) * 144 + 25, -78);
		this.numberBlock.add(this.add.image(0, 0, "number-block").setOrigin(0, 0.5));
		this.numberBlock.add(this.add.text(52, 0, String(this.targetNumber), {
			fontFamily: "Arial Rounded MT Bold, Arial, sans-serif",
			fontSize: this.targetNumber === 10 ? "50px" : "62px",
			color: "#000000"
		}).setOrigin(0.5));
		this.trainGroup.add(this.numberBlock);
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
		if (answer === this.targetNumber) {
			this.handleCorrectAnswer(message.slot);
			return;
		}

		this.handleWrongAnswer(message.slot);
	}

	private handleCorrectAnswer(slot: KidsButtonSlot): void {
		this.roundState = "ready-to-depart";
		this.setSunMood("happy");
		this.bridge.sendButtonView(this.createButtonView("idle", slot, "correct"));
	}

	private handleWrongAnswer(slot: KidsButtonSlot): void {
		this.setSunMood("sad");
		this.bridge.sendButtonView(this.createButtonView("idle", slot, "wrong"));
		this.time.delayedCall(900, () => {
			if (this.roundState === "answering") {
				this.setSunMood("neutral");
				this.sendIdleButtons();
			}
		});
	}

	private departTrain(): void {
		if (this.roundState === "answering") {
			this.setSunMood("sad");
			this.time.delayedCall(900, () => {
				if (this.roundState === "answering") {
					this.setSunMood("neutral");
				}
			});
			return;
		}

		if (this.roundState !== "ready-to-depart") {
			return;
		}

		this.roundState = "celebrating";
		this.setSunMood("happy");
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
			x: -this.getTrainWidth() - 80,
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
			values.add(Phaser.Math.Between(1, 10));
		}

		const shuffled = Phaser.Utils.Array.Shuffle([...values]);
		return new Map(ANSWER_SLOTS.map((slot, index) => [slot, shuffled[index]]));
	}

	private getTrainWidth(): number {
		return 178 + TRAIN_CAR_COUNT * 144;
	}
}
