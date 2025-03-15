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
    @Value("${google.clientId}")
    private String googleClientId;
    @Value("${google.clientSecret}")
    private String googleClientSecret;
    @Value("${google.redirectUri}")
    private String googleRedirectUri;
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

    public String getGoogleClientSecret() {
        var a = getSecretValue(googleClientSecret, googleClientSecret);
        System.out.println("googleClientSecret: " + a);

        return getSecretValue(googleClientSecret, googleClientSecret);
    }

    public String getGoogleRedirectUri() {
        var a = getSecretValue(googleRedirectUri, googleRedirectUri);
        System.out.println("googleRedirectUri: " + a);
        return getSecretValue(googleRedirectUri, googleRedirectUri);
    }

    public String getGoogleClientId() {
        var a = getSecretValue(googleClientId, googleClientId);
        System.out.println("googleClientId: " + a);
        return getSecretValue(googleClientId, googleClientId);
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

    private String getSecretValue(String key, String secretId) {
        SecretsManagerClient client = SecretsManagerClient.builder()
            .region(Region.of(region))
            .build();

        GetSecretValueRequest getSecretValueRequest = GetSecretValueRequest.builder()
            .secretId(secretId)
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
}
