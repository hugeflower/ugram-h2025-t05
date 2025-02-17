package com.app.ugram.api.user.mapper;

import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.domain.user.User;

import java.util.List;

public class UserMapper {
    public static UserResponse from(User user) {
        String profilePictureUrl = user.getProfilePictureUrl() == null
            ? null
            : user.getProfilePictureUrl().toString();

        return new UserResponse(
            user.getId(),
            user.getUserName().toString(),
            user.getFirstName().toString(),
            user.getLastName().toString(),
            user.getEmail().toString(),
            user.getPhoneNumber().toString(),
            user.getRegistrationDate().toString(),
            profilePictureUrl
        );
    }

    public static List<UserResponse> from(List<User> users) {
        return users.stream().map(UserMapper::from).toList();
    }
}
