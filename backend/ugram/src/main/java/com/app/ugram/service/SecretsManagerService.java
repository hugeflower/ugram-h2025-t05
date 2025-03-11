package com.app.ugram.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.secretsmanager.SecretsManagerClient;
import software.amazon.awssdk.services.secretsmanager.model.GetSecretValueRequest;
import software.amazon.awssdk.services.secretsmanager.model.GetSecretValueResponse;

@Service
public class SecretsManagerService {
    @Value("${aws.databaseSecrets}")
    private String databaseSecrets;
    @Value("${aws.region}")
    private String region;

    public String getDbUrl() {
        SecretsManagerClient client = SecretsManagerClient.builder()
            .region(Region.of(region))
            .build();

        GetSecretValueRequest getSecretValueRequest = GetSecretValueRequest.builder()
            .secretId(databaseSecrets)
            .build();

        GetSecretValueResponse getSecretValueResponse = client.getSecretValue(getSecretValueRequest);
        String secretString = getSecretValueResponse.secretString();

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode secretJson = objectMapper.readTree(secretString);
            String host = secretJson.get("host").asText();
            String dbName = secretJson.get("dbname").asText();
            String port = secretJson.get("port").asText();

            return String.format("jdbc:postgresql://%s:%s/%s", host, port, dbName);
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse the secret", e);
        }
    }

    public String getDbUsername() {
        return getSecretDbValue("username");
    }

    public String getDbPassword() {
        return getSecretDbValue("password");
    }

    public String getFrontendUrl() {
        return getSecretValue("frontendUrl");
    }

    private String getSecretDbValue(String key) {
        SecretsManagerClient client = SecretsManagerClient.builder()
            .region(Region.of(region))
            .build();

        GetSecretValueRequest getSecretValueRequest = GetSecretValueRequest.builder()
            .secretId(databaseSecrets)
            .build();

        GetSecretValueResponse getSecretValueResponse = client.getSecretValue(getSecretValueRequest);
        String secretString = getSecretValueResponse.secretString();
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode secretJson = objectMapper.readTree(secretString);
            return secretJson.get(key).asText();
        } catch (Exception e) {
            throw new RuntimeException("Failed to retrieve secret: " + key, e);
        }
    }

    private String getSecretValue(String key) {
        SecretsManagerClient client = SecretsManagerClient.builder()
            .region(Region.of(region))
            .build();

        GetSecretValueRequest getSecretValueRequest = GetSecretValueRequest.builder().build();

        GetSecretValueResponse getSecretValueResponse = client.getSecretValue(getSecretValueRequest);
        String secretString = getSecretValueResponse.secretString();
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode secretJson = objectMapper.readTree(secretString);
            return secretJson.get(key).asText();
        } catch (Exception e) {
            throw new RuntimeException("Failed to retrieve secret: " + key, e);
        }
    }
}
