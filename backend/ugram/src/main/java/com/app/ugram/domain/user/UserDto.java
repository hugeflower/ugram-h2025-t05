package com.app.ugram.domain.user;

import com.app.ugram.domain.utils.Email;

import java.util.UUID;

public record UserDto(
        UUID id,
        String name,
        String email
) {
    public UserDto(UUID id, String name, Email email) {
        this(id, name, email.toString());
    }
}
