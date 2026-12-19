import { AUTO, Game, Scale } from "phaser";
import { StartScene } from "./scenes/StartScene";
import "./style.css";

new Game({
    type: AUTO,
    parent: "game",
    width: 1280,
    height: 720,
    backgroundColor: "#171c29",
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
    },
    scene: [StartScene],
});
