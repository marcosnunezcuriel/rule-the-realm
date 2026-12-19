import assert from "node:assert/strict";
import test from "node:test";
import { checkHealth } from "../src/api/health.ts";

const url = "http://127.0.0.1:8080";

for (const [name, reply, expected] of [
    ["disponible", () => Response.json({ status: "UP" }), "up"],
    ["HTTP 503", () => new Response(null, { status: 503 }), "http"],
    ["JSON inesperado", () => Response.json({}), "invalid"],
    ["JSON inválido", () => new Response("html"), "invalid"],
    ["sin conexión", () => Promise.reject(new TypeError()), "offline"],
]) {
    test(name, async t => {
        t.mock.method(globalThis, "fetch", reply);

        const result = await checkHealth(url, new AbortController().signal);

        assert.equal(result, expected);
    });
}
