package com.app.ugram;

import com.app.ugram.service.SecretsManagerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile("!local")
public class AppConfig {
    @Autowired
    private SecretsManagerService secretsManagerService;

    @Bean
    public String datasourceUrl() {
        System.out.println(secretsManagerService.getDbUrl());
        return secretsManagerService.getDbUrl();
    }

    @Bean
    public String datasourceUsername() {
        System.out.println(secretsManagerService.getDbUsername());
        return secretsManagerService.getDbUsername();
    }

    @Bean
    public String datasourcePassword() {
        System.out.println(secretsManagerService.getDbPassword());
        return secretsManagerService.getDbPassword();
    }
}
