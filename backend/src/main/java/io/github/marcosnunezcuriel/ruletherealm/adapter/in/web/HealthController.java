package io.github.marcosnunezcuriel.ruletherealm.adapter.in.web;

import java.util.Map;

import io.github.marcosnunezcuriel.ruletherealm.application.port.in.CheckHealthUseCase;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class HealthController {

    private final CheckHealthUseCase checkHealth;

    @CrossOrigin(origins = {
        "http://localhost:5173", "http://127.0.0.1:5173",
        "http://localhost:4173", "http://127.0.0.1:4173"
    })
    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of("status", checkHealth.status());
    }
}
