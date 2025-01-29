package com.app.ugram.service;

import com.app.ugram.api.user.UserResponseDto;
import com.app.ugram.domain.user.User;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class UserAssembler {
    public UserResponseDto createResponseDto(User user) {
        return new UserResponseDto(user.toDto());
    }

    public List<UserResponseDto> createResponseDtoList(List<User> users) {
        return users.stream().map(this::createResponseDto).toList();
    }
}
