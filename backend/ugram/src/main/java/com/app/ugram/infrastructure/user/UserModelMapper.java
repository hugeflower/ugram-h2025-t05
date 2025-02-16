package com.app.ugram.infrastructure.user;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.Name;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;
import com.app.ugram.domain.utils.Url;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class UserModelMapper {
    public static UserModel from(User user) {
        String profilePictureUrl = user.getProfilePictureUrl() == null
            ? null
            : user.getProfilePictureUrl().toString();

        return new UserModel(
            user.getId().toString(),
            user.getUserName().toString(),
            user.getEmail().toString(),
            user.getLastName().toString(),
            user.getFirstName().toString(),
            user.getPhoneNumber().toString(),
            user.getRegistrationDate().toString(),
            profilePictureUrl
        );
    }

    public static List<User> from(List<UserModel> models) {
        return models.stream().map(UserModelMapper::from).toList();
    }

    public static User from(UserModel userModel) {
        UUID id = UUID.fromString(userModel.getId());
        UserName userName = new UserName(userModel.getUserName());
        Email email = new Email(userModel.getEmail());
        Name lastName = new Name(userModel.getLastName());
        Name firstName = new Name(userModel.getFirstName());
        PhoneNumber phoneNumber = new PhoneNumber(userModel.getPhoneNumber());
        Instant instant = Instant.parse(userModel.getRegistrationDate()); // todo : extract to factory
        UTCDateTime registrationDate = new UTCDateTime(instant);
        Url profilePictureUrl = new Url(userModel.getProfilePictureUrl());

        return User.createWithId(
            id,
            userName,
            email,
            lastName,
            firstName,
            phoneNumber,
            registrationDate,
            profilePictureUrl
        );
    }
}
