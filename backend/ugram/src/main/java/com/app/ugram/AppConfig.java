package com.app.ugram;

import com.app.ugram.service.SecretsManagerService;
import com.zaxxer.hikari.HikariDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.core.env.Environment;

@Configuration
@Profile("!local")
public class AppConfig {
    @Autowired
    private SecretsManagerService secretsManagerService;

    @Autowired
    private Environment env;
    @Bean
    public String dataSourceUrl() {
        System.out.println("@@@@@@@@@@@@@@@@@@@@@@@@@@@@ dataSourceUrl: " + secretsManagerService.getDbUrl());
        return secretsManagerService.getDbUrl();
    }

    @Bean
    public String datasourceUsername() {
        System.out.println("@@@@@@@@@@@@@@@@@@@@@@@@@@@@ username: " + secretsManagerService.getDbUsername());
        return secretsManagerService.getDbUsername();
    }

    @Bean
    public String datasourcePassword() {
        System.out.println("@@@@@@@@@@@@@@@@@@@@@@@@@@@@ password: " + secretsManagerService.getDbPassword());
        return secretsManagerService.getDbPassword();
    }
}
