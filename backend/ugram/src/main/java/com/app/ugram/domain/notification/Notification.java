package com.app.ugram.domain.notification;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;

import java.time.Instant;
import java.util.UUID;

public class Notification {
    private UUID id;
    private UUID userId;
    private UUID publicationId;
    private UserName fromUser;
    private NotificationType type;
    private UTCDateTime creationDateTime;
    private boolean seen;

    private Notification(UUID id, UUID userId, UUID publicationId, UserName fromUser, NotificationType type, UTCDateTime creationDateTime, boolean seen) {
        this.id = id;
        this.userId = userId;
        this.publicationId = publicationId;
        this.fromUser = fromUser;
        this.type = type;
        this.creationDateTime = creationDateTime;
        this.seen = seen;
    }

    public static Notification createNew(UUID userId, UUID publicationId, UserName fromUser, NotificationType type) {
        UUID id = UUID.randomUUID();
        UTCDateTime creationDateTime = new UTCDateTime(Instant.now());

        return new Notification(id, userId, publicationId, fromUser, type, creationDateTime, false);
    }

    public static Notification createWithId(
        UUID id, UUID userId,
        UUID publicationId,
        UserName fromUser,
        NotificationType type,
        UTCDateTime creationDateTime,
        boolean seen
    ) {
        return new Notification(id, userId, publicationId, fromUser, type, creationDateTime, seen);
    }

    public UUID getId() {
        return id;
    }

    public UUID getUserId() {
        return userId;
    }

    public UUID getPublicationId() {
        return publicationId;
    }

    public UserName getFromUser() {
        return fromUser;
    }

    public NotificationType getType() {
        return type;
    }

    public UTCDateTime getCreationDateTime() {
        return creationDateTime;
    }

    public boolean isSeen() {
        return seen;
    }

    public void setSeen(boolean seen) {
        this.seen = seen;
    }
}
