package com.app.ugram.infrastructure.notification;

import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.notification.NotificationType;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;

import java.time.Instant;
import java.util.UUID;

public class NotificationModelMapper {
    public static NotificationModel from(Notification notification) {
        return new NotificationModel(
            notification.getId().toString(),
            notification.getUserId().toString(),
            notification.getPublicationId().toString(),
            notification.getFromUser().toString(),
            notification.getType().toString(),
            notification.getCreationDateTime().toString(),
            notification.isSeen()
        );
    }

    public static Notification from(NotificationModel notificationModel) {
        UUID id = UUID.fromString(notificationModel.getId());
        UUID userId = UUID.fromString(notificationModel.getUserId());
        UUID publicationId = UUID.fromString(notificationModel.getPublicationId());
        UserName from = new UserName(notificationModel.getFromUser());
        NotificationType type = NotificationType.valueOf(notificationModel.getType());
        UTCDateTime creationDateTime = new UTCDateTime(Instant.parse(notificationModel.getCreationDateTime()));

        return Notification.createWithId(
            id,
            userId,
            publicationId,
            from,
            type,
            creationDateTime,
            notificationModel.isSeen()
        );
    }
}
