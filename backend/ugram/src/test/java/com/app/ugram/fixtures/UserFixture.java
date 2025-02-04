package com.app.ugram.fixtures;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

import java.util.UUID;

public class UserFixture {
    // User 1
    public static final UUID ANY_UUID = UUID.fromString("43f2ee2c-3dc9-431f-9810-271c18b861c4");
    public static final UserName ANY_USERNAME = new UserName("poulpe.gluant");
    public static final Email ANY_EMAIL = new Email("poulpe.gluant@gmail.com");
    public static final String ANY_LAST_NAME = "Gluant";
    public static final String ANY_FIRST_NAME = "Poulpe";
    public static final PhoneNumber ANY_PHONE_NUMBER = new PhoneNumber("666-666-6666");
    public static final UTCDateTime ANY_REGISTRATION_DATE = new UTCDateTime(2025, 1, 1);
    public static final String ANY_PROFILE_PICTURE_URL = "https://www.elexir-fantomatique.com";

    // User 2
    public static final UserName ANY_OTHER_USERNAME = new UserName("grenouille.immobile");
    public static final Email ANY_OTHER_EMAIL = new Email("grenouille.immobile@gmail.com");
    public static final String ANY_OTHER_FIRST_NAME = "Grenouille";
    public static final String ANY_OTHER_LAST_NAME = "Immobile";
    public static final PhoneNumber ANY_OTHER_PHONE_NUMBER = new PhoneNumber("555-555-5555");
    public static final UTCDateTime ANY_OTHER_REGISTRATION_DATE = new UTCDateTime(2024, 9, 2);
    public static final String ANY_OTHER_PROFILE_PICTURE_URL = "https://www.sous-marin.com";

    public static User ANY_EXISTING_USER =
        User.rebuild(ANY_UUID, ANY_USERNAME, ANY_EMAIL, ANY_LAST_NAME, ANY_FIRST_NAME, ANY_PHONE_NUMBER, ANY_REGISTRATION_DATE, ANY_PROFILE_PICTURE_URL);
    public static User ANY_NEW_USER =
        User.create(ANY_OTHER_USERNAME, ANY_OTHER_EMAIL, ANY_OTHER_LAST_NAME, ANY_OTHER_FIRST_NAME, ANY_OTHER_PHONE_NUMBER, ANY_OTHER_REGISTRATION_DATE,
            ANY_OTHER_PROFILE_PICTURE_URL);
}
