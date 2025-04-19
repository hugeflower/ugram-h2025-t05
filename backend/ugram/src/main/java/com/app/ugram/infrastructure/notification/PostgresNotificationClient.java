package com.app.ugram.infrastructure.notification;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostgresNotificationClient extends JpaRepository<NotificationModel, String> {
    List<NotificationModel> findByUserIdAndSeenFalse(String userId, Pageable pageable);
    List<NotificationModel> findByPublicationId(String publicationId);
}
