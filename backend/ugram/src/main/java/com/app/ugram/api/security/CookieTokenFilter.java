package com.app.ugram.api.security;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

public class CookieTokenFilter extends OncePerRequestFilter {

    private final JwtDecoder jwtDecoder;

    public CookieTokenFilter(JwtDecoder jwtDecoder) {
        this.jwtDecoder = jwtDecoder;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain) throws ServletException, IOException {
        Cookie[] cookies = request.getCookies();
        String idToken = "";
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (cookie.getName().equals("id_token")) {
                    idToken = cookie.getValue();
                    break;
                }
            }
            if (idToken != null) {
                try {
                    Jwt jwt = jwtDecoder.decode(idToken);
                    JwtAuthenticationToken jwtAuthenticationToken = new JwtAuthenticationToken(jwt);
                    jwtAuthenticationToken.setAuthenticated(true);
                    SecurityContextHolder.getContext().setAuthentication(jwtAuthenticationToken);
                } catch (JwtException e) {
                    SecurityContextHolder.clearContext();
                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid access token");
                }
            }
        }

        chain.doFilter(request, response);
    }
}
