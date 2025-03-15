package com.app.ugram.api.security;

import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

@Component
public class CookieFactory {

    public ResponseCookie createIdTokenCookie(String idToken) {
        return ResponseCookie.from("id_token", idToken)
            .httpOnly(true)
            .secure(true)
            .path("/")
            .sameSite("None")
            .maxAge(3600)
            .domain("https://d2ot6lpz34r7nx.cloudfront.net")
            .build();
    }
}
