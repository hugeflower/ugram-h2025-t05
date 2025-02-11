package com.app.ugram.api.user.request;

public record UserRequest(
    String userName,
    String email,
    String lastName,
    String firstName,
    String phoneNumber
) {
}
