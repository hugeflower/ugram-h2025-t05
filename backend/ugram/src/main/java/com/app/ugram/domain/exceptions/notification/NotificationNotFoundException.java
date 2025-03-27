package com.app.ugram.domain.exceptions.notification;

import com.app.ugram.domain.exceptions.CustomException;

import java.util.UUID;

public class NotificationNotFoundException extends CustomException {
    public static final String EXCEPTION_TYPE = "NOTIFICATION_NOT_FOUND";
    public static final String MESSAGE = "notification %s not found";
    public NotificationNotFoundException(UUID notificationId) {
        super(EXCEPTION_TYPE, String.format(MESSAGE, notificationId.toString()));
    }
}
