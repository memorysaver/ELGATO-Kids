import Phaser from "phaser";

import { NumberTrainScene } from "./number-train-scene";
import "./styles.css";

new Phaser.Game({
	type: Phaser.AUTO,
	parent: "game",
	backgroundColor: "#8dd7ff",
	scale: {
		mode: Phaser.Scale.FIT,
		autoCenter: Phaser.Scale.CENTER_BOTH,
		width: 1280,
		height: 720
	},
	scene: [NumberTrainScene]
});
