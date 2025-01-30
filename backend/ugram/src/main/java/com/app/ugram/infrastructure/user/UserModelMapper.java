package com.app.ugram.infrastructure.user;

import com.app.ugram.domain.time.GMTDate;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

import java.time.Instant;
import java.util.UUID;

public class UserModelMapper {
    public static UserModel from(User user) {
        return new UserModel(
            user.getId().toString(),
            user.getUserName(),
            user.getEmail().toString(),
            user.getLastName(),
            user.getFirstName(),
            user.getPhoneNumber().toString(),
            user.getRegistrationDate().toString(),
            user.getProfilePictureUrl()
        );
    }

    public static User from(UserModel userModel) {
        UUID id = UUID.fromString(userModel.getId());
        Email email = new Email(userModel.getEmail());
        PhoneNumber phoneNumber = new PhoneNumber(userModel.getPhoneNumber());
        Instant instant = Instant.parse(userModel.getRegistrationDate()); // todo : extract to factory
        GMTDate registrationDate = new GMTDate(instant);

        return User.rebuild(
            id,
            userModel.getName(),
            email,
            userModel.getLastName(),
            userModel.getFirstName(),
            phoneNumber,
            registrationDate,
            userModel.getProfilePictureUrl()
        );
    }
}
