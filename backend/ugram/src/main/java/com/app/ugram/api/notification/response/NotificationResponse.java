package com.app.ugram.api.notification.response;

public record NotificationResponse(
    String id,
    String userId,
    String publicationId,
    String fromUser,
    String type,
    String creationDateTime,
    boolean seen
) { }
