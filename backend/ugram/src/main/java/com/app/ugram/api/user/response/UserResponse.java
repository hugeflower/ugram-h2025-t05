package com.app.ugram.api.user.response;

import java.util.UUID;

public record UserResponse(
    UUID id,
    String userName,
    String firstName,
    String lastName,
    String email,
    String phoneNumber,
    String registrationDate,
    String profilePictureUrl
) {
}
