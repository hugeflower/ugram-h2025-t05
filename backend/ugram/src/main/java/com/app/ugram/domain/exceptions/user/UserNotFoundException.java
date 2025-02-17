package com.app.ugram.domain.exceptions.user;

import com.app.ugram.domain.exceptions.CustomException;

import java.util.UUID;

public class UserNotFoundException extends CustomException {
    public static final String EXCEPTION_TYPE = "USER_NOT_FOUND";
    public static final String MESSAGE = "user %s not found";
    public UserNotFoundException(UUID userId) {
        super(EXCEPTION_TYPE, String.format(MESSAGE, userId.toString()));
    }
}
