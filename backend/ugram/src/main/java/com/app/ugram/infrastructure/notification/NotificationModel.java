package com.app.ugram.infrastructure.notification;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "notification")
public class NotificationModel {
    @Id
    private String id;
    private String userId;
    private String publicationId;
    private String fromUser;
    private String type;
    private String creationDateTime;
    private boolean seen;

    public NotificationModel(String id, String userId, String publicationId, String from, String type, String creationDateTime, boolean seen) {
        this.id = id;
        this.userId = userId;
        this.publicationId = publicationId;
        this.fromUser = from;
        this.type = type;
        this.creationDateTime = creationDateTime;
        this.seen = seen;
    }

    public NotificationModel() {
    }

    public String getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public String getPublicationId() {
        return publicationId;
    }

    public String getFromUser() {
        return fromUser;
    }

    public String getType() {
        return type;
    }

    public String getCreationDateTime() {
        return creationDateTime;
    }

    public boolean isSeen() {
        return seen;
    }
}
