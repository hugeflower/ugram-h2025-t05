package com.app.ugram.api.notification.mapper;

import com.app.ugram.api.notification.response.NotificationResponse;
import com.app.ugram.domain.notification.Notification;

import java.util.List;

public class NotificationMapper {
    public static NotificationResponse from(Notification notification) {
        return new NotificationResponse(
            notification.getId().toString(),
            notification.getUserId().toString(),
            notification.getPublicationId().toString(),
            notification.getFromUser().toString(),
            notification.getType().toString(),
            notification.getCreationDateTime().toString(),
            notification.isSeen()
        );
    }

    public static List<NotificationResponse> from(List<Notification> notifications) {
        return notifications.stream().map(NotificationMapper::from).toList();
    }
}
