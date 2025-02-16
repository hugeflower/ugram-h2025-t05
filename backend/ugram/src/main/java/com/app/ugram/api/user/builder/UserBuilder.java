package com.app.ugram.api.user.builder;

import com.app.ugram.api.user.request.UpdateUserRequest;
import com.app.ugram.api.user.request.UserRequest;
import com.app.ugram.domain.user.Name;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

public class UserBuilder {
    public static User build(UserRequest request) {
        UserName userName = new UserName(request.userName());
        Email email = new Email(request.email());
        Name lastName = new Name(request.lastName());
        Name firstName = new Name(request.firstName());
        PhoneNumber phoneNumber = new PhoneNumber(request.phoneNumber());

        return User.createNew(
            userName,
            email,
            lastName,
            firstName,
            phoneNumber
        );
    }

    public static void updateFields(User user, UpdateUserRequest request) {
        Email email = new Email(request.email());
        Name lastName = new Name(request.lastName());
        Name firstName = new Name(request.firstName());
        PhoneNumber phoneNumber = new PhoneNumber(request.phoneNumber());

        user.setEmail(email);
        user.setPhoneNumber(phoneNumber);
        user.setLastName(lastName);
        user.setFirstName(firstName);
    }
}
