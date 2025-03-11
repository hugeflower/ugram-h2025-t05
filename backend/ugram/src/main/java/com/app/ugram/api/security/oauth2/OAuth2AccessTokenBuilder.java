package com.app.ugram.api.security.oauth2;

import org.springframework.security.oauth2.core.OAuth2AccessToken;

import java.time.Instant;

public class OAuth2AccessTokenBuilder {

    public static OAuth2AccessToken toAuth2AccessToken(String accessToken) {
        return new OAuth2AccessToken(
            OAuth2AccessToken.TokenType.BEARER,
            accessToken,
            Instant.now(),
            Instant.now().plusSeconds(3600)
        );
    }
}
