package com.app.ugram.api.notification.request;

public record NotificationRequest(
    String userId,
    String publicationId,
    String type,
    String fromUser
) {
}
