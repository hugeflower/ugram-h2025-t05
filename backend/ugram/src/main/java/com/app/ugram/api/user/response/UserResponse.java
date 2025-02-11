package com.app.ugram.api.user.response;

import java.util.UUID;

public record UserResponse(
    UUID id,
    String firstName,
    String lastName,
    String email,
    String phoneNumber
) {
}
