package com.app.ugram.api.user;

import com.app.ugram.domain.user.UserDto;

public record UserResponseDto(
        UserDto user
) { }
