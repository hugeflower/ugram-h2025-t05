package com.app.ugram.api.user.request;

public record UpdateUserRequest(
    String firstName,
    String lastName,
    String email,
    String phoneNumber) {

}
