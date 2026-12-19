import { Scene, VERSION } from "phaser";

export class StartScene extends Scene {
    constructor() {
        super("StartScene");
    }

    create(): void {
        const { centerX, centerY } = this.cameras.main;

        this.add.text(centerX, centerY - 40, "Rule the Realm", {
        fontFamily: "Georgia, serif",
        fontSize: "80px",
        color: "#f4d395",
        }).setOrigin(0.5);

        this.add.text(centerX, centerY + 48, `Escena inicial · Phaser ${VERSION}`, {
        fontFamily: "Arial, sans-serif",
        fontSize: "36px",
        color: "#f2f0e9",
        }).setOrigin(0.5);
    }
}
