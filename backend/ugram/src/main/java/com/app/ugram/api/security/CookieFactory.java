package com.app.ugram.api.security;

import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

@Component
public class CookieFactory {

    public ResponseCookie createAccessTokenCookie(String accessToken) {
        return ResponseCookie.from("id_token", accessToken)
            .httpOnly(true)
            .secure(true)
            .path("/")
            .sameSite("None")
            .maxAge(3600)
            .build();
    }
}
