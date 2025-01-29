package com.app.ugram.api.user.mapper;

import com.app.ugram.api.user.response.UserResponse;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Email;

import java.util.List;
import java.util.UUID;

public final class UserResponseMapper {
    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getEmail().toString());
    }

    public static List<UserResponse> from(List<User> users) {
        return users.stream().map(UserResponseMapper::from).toList();
    }
}
