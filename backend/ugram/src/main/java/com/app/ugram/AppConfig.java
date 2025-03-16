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
    public HikariDataSource dataSourceUrl() {
        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(secretsManagerService.getDbUrl());
        dataSource.setUsername(secretsManagerService.getDbUsername());
        dataSource.setPassword(secretsManagerService.getDbPassword());
        dataSource.setDriverClassName(env.getProperty("spring.datasource.driver-class-name", "org.postgresql.Driver"));
        return dataSource;
    }

    @Bean
    public String datasourceUsername() {
        return secretsManagerService.getDbUsername();
    }
    @Bean
    public String datasourcePassword() {
        return secretsManagerService.getDbPassword();
    }
    @Bean
    public String googleClientId() {
        return secretsManagerService.getGoogleClientId();
    }
    @Bean
    public String googleClientSecret() {
        return secretsManagerService.getGoogleClientSecret();
    }
    @Bean
    public String googleRedirectUri() {
        return secretsManagerService.getGoogleRedirectUri();
    }
}
