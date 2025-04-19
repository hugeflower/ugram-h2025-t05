package com.app.ugram.domain.notification;

import java.util.List;
import java.util.UUID;

public interface NotificationRepository {
    void create(Notification notification);
    void update(Notification notification);
    List<Notification> getUnseenByUserId(UUID userId, int page, int limit);

    Notification findById(UUID id);
    void deleteByPublicationId(UUID publicationId);
}
