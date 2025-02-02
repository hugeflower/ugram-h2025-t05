package com.app.ugram.api.user.request;

public record UserRequest(
    String userName,
    String email,
    String lastName,
    String firstName,
    String phoneNumber,
    String registrationDate, // format : "2060-05-21T15:23:20:142Z"
    String profilePictureUrl
) {
}
