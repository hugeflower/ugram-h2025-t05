package com.app.ugram.api.security.oauth2;

import com.app.ugram.domain.user.Name;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;
import org.springframework.security.oauth2.core.user.OAuth2User;

public class OAuth2GoogleUserBuilder {

    public static User buildFromOAuth2(OAuth2User user) {
        String email = getAttributeValue(user, "email");
        Email userEmail = new Email(email);
        Name lastName = new Name(getAttributeValue(user, "family_name"));
        Name firstName = new Name(getAttributeValue(user, "given_name"));
        UserName userName = new UserName(getUsernameFromEmail(email));
        PhoneNumber phoneNumber = new PhoneNumber("555-555-5555");
        return User.createNew(userName, userEmail, lastName, firstName, phoneNumber);
    }

    private static String getAttributeValue(OAuth2User oauth2User, String attributeName) {
        try {
            return oauth2User.getAttribute(attributeName);
        } catch (NullPointerException e) {
            return "";
        }
    }

    private static String getUsernameFromEmail(String email) {
        int index = email.indexOf('@');
        return email.substring(0, index);
    }
}
