package com.app.ugram.api.notification.mapper;

import com.app.ugram.api.notification.response.NotificationResponse;
import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.utils.Url;

import java.util.HashMap;
import java.util.List;
import java.util.UUID;

public class NotificationMapper {

    public static NotificationResponse from(Notification notification, Url thumbnailUrl) {
        return new NotificationResponse(
            notification.getId().toString(),
            notification.getUserId().toString(),
            notification.getPublicationId().toString(),
            thumbnailUrl.toString(),
            notification.getFromUser().toString(),
            notification.getType().toString(),
            notification.getCreationDateTime().toString(),
            notification.isSeen()
        );
    }

    public static List<NotificationResponse> from(List<Notification> notifications, HashMap<UUID, Url> thumbnails) {
        return notifications.stream().map(notification -> {
            Url thumbnailUrl = thumbnails.get(notification.getPublicationId());
            return from(notification, thumbnailUrl);
        }).toList();
    }
}
