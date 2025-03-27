package com.app.ugram.api.notification.builder;

import com.app.ugram.api.notification.request.NotificationRequest;
import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.notification.NotificationType;
import com.app.ugram.domain.user.UserName;

import java.util.UUID;

public class NotificationBuilder {
    public static Notification build(NotificationRequest request) {
        UUID userId = UUID.fromString(request.userId());
        UUID publicationId = UUID.fromString(request.publicationId());
        UserName userName = new UserName(request.fromUser());
        NotificationType type = NotificationType.valueOf(request.type());

        return Notification.createNew(
            userId,
            publicationId,
            userName,
            type
        );
    }
}
