package io.github.marcosnunezcuriel.ruletherealm;

import io.github.marcosnunezcuriel.ruletherealm.application.port.in.CheckHealthUseCase;
import io.github.marcosnunezcuriel.ruletherealm.application.service.CheckHealthService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class RuleTheRealmApplication {

    public static void main(String[] args) {
        SpringApplication.run(RuleTheRealmApplication.class, args);
    }

    @Bean
    CheckHealthUseCase checkHealthUseCase() {
        return new CheckHealthService();
    }
}
