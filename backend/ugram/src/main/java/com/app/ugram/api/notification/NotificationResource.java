package com.app.ugram.api.notification;

import com.app.ugram.api.notification.builder.NotificationBuilder;
import com.app.ugram.api.notification.mapper.NotificationMapper;
import com.app.ugram.api.notification.request.NotificationRequest;
import com.app.ugram.api.notification.response.NotificationResponse;
import com.app.ugram.domain.exceptions.publication.UpdatingForbiddenPublicationException;
import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.service.NotificationService;
import com.app.ugram.service.PublicationService;
import com.app.ugram.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.HashMap;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/notifications")
public class NotificationResource {
    private final NotificationService service;
    private final PublicationService publicationService;
    private final UserService userService;

    @Autowired
    public NotificationResource(NotificationService notificationService, PublicationService publicationService, UserService userService) {
        this.service = notificationService;
        this.publicationService = publicationService;
        this.userService = userService;
    }

    @PostMapping("")
    public ResponseEntity<String> createNotification(@RequestBody NotificationRequest request) {
        Notification notification = NotificationBuilder.build(request);
        service.createNotification(notification);
        URI location = URI.create(String.format("/notification/%s", notification.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PutMapping("/{id}/seen")
    public ResponseEntity<Void> setSeenNotification(@PathVariable UUID id) {
        Notification notification = service.getNotificationById(id);
        User currentUser = userService.getCurrentUser();
        if (!notification.getUserId().equals(currentUser.getId())) {
            throw new UpdatingForbiddenPublicationException();
        }
        notification.setSeen(true);
        service.updateNotification(notification);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/unseen")
    public ResponseEntity<List<NotificationResponse>> getUnseenNotifications(
        @RequestParam(value = "page", defaultValue = "0") int page,
        @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        User currentUser = userService.getCurrentUser();
        List<Notification> notifications = service.getUnseenNotificationsByUserId(currentUser.getId(), page, limit);

        HashMap<UUID, Url> thumbnails = new HashMap<>();
        notifications.forEach(notification -> {
            Url thumbnailUrl = publicationService.getPublicationById(notification.getPublicationId()).getThumbnailUrl();
            thumbnails.put(notification.getPublicationId(), thumbnailUrl);
        });

        List<NotificationResponse> response = NotificationMapper.from(notifications, thumbnails);

        return ResponseEntity.ok(response);
    }
}
