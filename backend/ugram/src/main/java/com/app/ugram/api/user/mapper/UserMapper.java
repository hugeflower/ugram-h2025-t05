package com.app.ugram.api.user.mapper;

import com.app.ugram.api.user.request.UserRequest;
import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.domain.time.GMTDate;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;

import java.time.Instant;
import java.util.List;

public final class UserMapper {
    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getFirstName(), user.getEmail().toString());
    }

    public static List<UserResponse> from(List<User> users) {
        return users.stream().map(UserMapper::from).toList();
    }

    public static User from(UserRequest request) {
        Email email = new Email(request.email());
        PhoneNumber phoneNumber = new PhoneNumber(request.phoneNumber());
        Instant instant = Instant.parse(request.registrationDate()); // todo : handle error
        GMTDate registrationDate = new GMTDate(instant);

        return User.create(
            request.userName(),
            email,
            request.lastName(),
            request.firstName(),
            phoneNumber,
            registrationDate,
            request.profilePictureUrl()
        );
    }
}
