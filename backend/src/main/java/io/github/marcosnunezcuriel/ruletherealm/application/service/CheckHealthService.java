package io.github.marcosnunezcuriel.ruletherealm.application.service;

import io.github.marcosnunezcuriel.ruletherealm.application.port.in.CheckHealthUseCase;

public final class CheckHealthService implements CheckHealthUseCase {

    @Override
    public String status() {
        return "UP";
    }
}
