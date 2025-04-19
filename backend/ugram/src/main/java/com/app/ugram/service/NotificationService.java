package com.app.ugram.service;

import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.notification.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class NotificationService {
    private final NotificationRepository notificationRepository;

    @Autowired
    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public void createNotification(Notification notification) {
        notificationRepository.create(notification);
    }

    public void updateNotification(Notification notification) {
        notificationRepository.update(notification);
    }

    public List<Notification> getUnseenNotificationsByUserId(UUID userId, int page, int limit) {
        return notificationRepository.getUnseenByUserId(userId, page, limit);
    }

    public Notification getNotificationById(UUID id) {
        return notificationRepository.findById(id);
    }

    public void deleteNotificationByPublicationId(UUID publicationId) {
        notificationRepository.deleteByPublicationId(publicationId);
    }
}
