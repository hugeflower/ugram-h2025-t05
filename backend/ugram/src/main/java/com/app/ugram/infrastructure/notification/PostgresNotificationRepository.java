package com.app.ugram.infrastructure.notification;

import com.app.ugram.domain.exceptions.notification.NotificationNotFoundException;
import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.notification.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;

@Component
public class PostgresNotificationRepository implements NotificationRepository {
    private final PostgresNotificationClient client;

    @Autowired
    public PostgresNotificationRepository(PostgresNotificationClient client) {
        this.client = client;
    }

    @Override
    public void create(Notification notification) {
        NotificationModel model = NotificationModelMapper.from(notification);
        client.save(model);
    }

    @Override
    public void update(Notification notification) {
        NotificationModel model = NotificationModelMapper.from(notification);
        client.save(model);
    }

    @Override
    public List<Notification> getUnseenByUserId(UUID userId, int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("creationDateTime").descending());
        List<NotificationModel> models = client.findByUserIdAndSeenFalse(userId.toString(), pageable);
        if (models.isEmpty()) {
            return List.of();
        }

        return models.stream().map(NotificationModelMapper::from).toList();
    }

    @Override
    public Notification findById(UUID id) {
        NotificationModel model = client
            .findById(id.toString())
            .orElse(null);

        if (model == null) {
            throw new NotificationNotFoundException(id);
        }

        return NotificationModelMapper.from(model);
    }

    @Override
    public void deleteByPublicationId(UUID publicationId) {
        List<NotificationModel> relatedNotifications = client.findByPublicationId(publicationId.toString());
        for (NotificationModel notificationModel : relatedNotifications) {
            client.deleteById(notificationModel.getId());
        }
    }
}
