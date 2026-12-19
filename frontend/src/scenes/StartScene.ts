import { Scene, VERSION } from "phaser";
import { checkHealth, type HealthResult } from "../api/health";

const messages: Record<HealthResult, string> = {
    up: "Servidor conectado",
    offline: "Sin conexión. Comprueba el servidor y recarga.",
    timeout: "El servidor ha tardado demasiado. Recarga para reintentar.",
    http: "El servidor ha devuelto un error HTTP.",
    invalid: "Respuesta inesperada del servidor.",
    config: "Falta configurar VITE_API_URL.",
};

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

        const status = this.add.text(centerX, centerY + 120, "Conectando…", {
            fontFamily: "Arial, sans-serif",
            fontSize: "30px",
            color: "#f2f0e9",
        }).setOrigin(0.5);

        const request = new AbortController();

        status.once("destroy", () => request.abort());

        void checkHealth(import.meta.env.VITE_API_URL, request.signal).then(result => {
            if (request.signal.aborted) return;

            status.setText(messages[result]);
            status.setColor(result === "up" ? "#a4e5bb" : "#ffb8a8");
        });
    }
}
