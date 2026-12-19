export type HealthResult =
    "up" | "offline" | "timeout" | "http" | "invalid" | "config";

export async function checkHealth(
    baseUrl: string | undefined,
    signal: AbortSignal
): Promise<HealthResult> {
    if (!baseUrl?.trim()) return "config";

    const timeout = AbortSignal.timeout(5000);

    try {
        const response = await fetch(new URL("/api/health", baseUrl), {
            cache: "no-store",
            signal: AbortSignal.any([signal, timeout]),
        });

        if (response.status !== 200) return "http";

        const data: unknown = await response.json();

        return typeof data === "object" && data !== null &&
            "status" in data && data.status === "UP" ? "up" : "invalid";
    } catch (error) {
        if (timeout.aborted) return "timeout";
        if (error instanceof SyntaxError) return "invalid";
        return "offline";
    }
}
