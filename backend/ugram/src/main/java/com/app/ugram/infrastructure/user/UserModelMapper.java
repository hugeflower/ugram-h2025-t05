package com.app.ugram.infrastructure.user;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

import java.time.Instant;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public class UserModelMapper {
    public static UserModel from(User user) {
        return new UserModel(
            user.getId().toString(),
            user.getUserName().toString(),
            user.getEmail().toString(),
            user.getLastName(),
            user.getFirstName(),
            user.getPhoneNumber().toString(),
            user.getRegistrationDate().toString()
        );
    }

    public static List<User> from(List<UserModel> models) {
        return models.stream().map(UserModelMapper::from).toList();
    }

    public static User from(UserModel userModel) {
        UUID id = UUID.fromString(userModel.getId());
        UserName userName = new UserName(userModel.getUserName());
        Email email = new Email(userModel.getEmail());
        PhoneNumber phoneNumber = new PhoneNumber(userModel.getPhoneNumber());
        ZonedDateTime zdt = ZonedDateTime.parse(
            userModel.getRegistrationDate(),
            DateTimeFormatter.ISO_ZONED_DATE_TIME
        );  // todo : extract to factory
        Instant instant = zdt.toInstant();
        GMTDate registrationDate = new GMTDate(instant);

        return User.createWithId(
            id,
            userName,
            email,
            userModel.getLastName(),
            userModel.getFirstName(),
            phoneNumber,
            registrationDate
        );
    }
}
