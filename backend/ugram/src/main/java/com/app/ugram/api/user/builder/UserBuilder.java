package com.app.ugram.api.user.builder;

import com.app.ugram.api.user.request.UserRequest;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

public class UserBuilder {
    public static User build(UserRequest request) {
        UserName userName = new UserName(request.userName());
        Email email = new Email(request.email());
        PhoneNumber phoneNumber = new PhoneNumber(request.phoneNumber());

        return User.createNew(
            userName,
            email,
            request.lastName(),
            request.firstName(),
            phoneNumber
        );
    }
}
