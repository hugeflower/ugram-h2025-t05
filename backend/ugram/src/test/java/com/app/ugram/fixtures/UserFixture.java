package com.app.ugram.fixtures;

import java.util.UUID;

import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Email;

public class UserFixture {
    public static final String ANY_NAME = "Poulpe Gluant";
    public static final String ANY_OTHER_NAME = "Grenouille Immobile";
    public static final Email ANY_EMAIL = new Email("poulpe.gluant@gmail.com");
    public static final Email ANY_OTHER_EMAIL = new Email("grenouille.immobile@gmail.com");
    public static final UUID ANY_UUID = UUID.fromString("43f2ee2c-3dc9-431f-9810-271c18b861c4");
    public static User ANY_EXISTING_USER = User.rebuild(ANY_UUID, ANY_NAME, ANY_EMAIL);
    public static User ANY_NEW_USER = User.create(ANY_OTHER_NAME, ANY_OTHER_EMAIL);

    public static User aUserWithSpecificEmail(Email email) {
        return User.create(ANY_NAME, email);
    }
}
