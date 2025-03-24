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
//            .domain("d2ot6lpz34r7nx.cloudfront.net")
//            .domain("http://localhost")
            .maxAge(3600)
            .build();
    }
}
