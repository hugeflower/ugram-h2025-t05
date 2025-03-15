package com.app.ugram.api.security.oauth2;

import com.app.ugram.api.security.CookieFactory;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    private final UserService userService;
    private final CookieFactory cookieFactory;

    @Autowired
    public OAuth2LoginSuccessHandler(UserService userService, CookieFactory cookieFactory) {
        this.userService = userService;
        this.cookieFactory = cookieFactory;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException {
        OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) authentication;
        OidcUser oidcUser = (OidcUser) oauthToken.getPrincipal();
        String idToken = oidcUser.getIdToken().getTokenValue();
        OAuth2User oauth2User = (OAuth2User) authentication.getPrincipal();
        String email = oauth2User.getAttribute("email");
        String userId;
        try {
            User existingUser = userService.getUserByEmail(new Email(email));
            userId = existingUser.getId().toString();
        } catch (Exception e) {
            User newUser = OAuth2GoogleUserBuilder.buildFromOAuth2(oauth2User);
            newUser.setProfilePictureUrl(new Url(oauth2User.getAttribute("picture")));
            userService.create(newUser);
            User createdUser = userService.getUserByEmail(newUser.getEmail());
            userId = createdUser.getId().toString();
        }
        ResponseCookie cookie = cookieFactory.createIdTokenCookie(idToken);
        System.out.println("cookie @@@@: " + cookie.toString());
        response.addHeader("Set-Cookie", cookie.toString());
        response.setHeader("Access-Control-Allow-Origin", "https://d2ot6lpz34r7nx.cloudfront.net/");
        response.setHeader("Access-Control-Allow-Credentials", "true");
        response.sendRedirect("https://d2ot6lpz34r7nx.cloudfront.net" + "/login?userAuthenticated=" + userId);
//        response.sendRedirect("http://localhost:5173" + "/login?userAuthenticated=" + userId);
    }
}
