package com.app.ugram.domain.mention;

import com.app.ugram.domain.user.UserName;

import java.util.UUID;

public class Mention {
    private UUID id;
    private UUID userId;
    private UserName username;
    private UUID publicationId;
    private Mention(UUID id, UUID userId, UserName username, UUID publicationId) {
        this.id = id;
        this.userId = userId;
        this.username = username;
        this.publicationId = publicationId;
    }
    public static Mention create(UUID userId, UserName username, UUID publicationId) {
        UUID id = UUID.randomUUID();
        return new Mention(id, userId, username, publicationId);
    }
    public static Mention rebuild(UUID id, UUID userId, UserName username, UUID publicationId) {
        return new Mention(id, userId, username, publicationId);
    }

    public UUID getId() {
        return id;
    }

    public UUID getUserId() {
        return userId;
    }

    public UserName getUsername() {
        return username;
    }

    public UUID getPublicationId() {
        return publicationId;
    }
}
