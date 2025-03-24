package com.app.ugram.domain.comment;

import com.app.ugram.domain.time.UTCDateTime;

import java.time.Instant;
import java.util.UUID;

public class Comment {
    private final UUID id;
    private final UUID ownerId;
    private final CommentContent content;
    private final UTCDateTime creationDateTime;

    private Comment(UUID id, UUID ownerId, CommentContent content, UTCDateTime creationDateTime) {
        this.id = id;
        this.ownerId = ownerId;
        this.creationDateTime = creationDateTime;
        this.content = content;
    }

    public static Comment createNew(UUID ownerId, CommentContent content) {
        UUID id = UUID.randomUUID();
        UTCDateTime creationDateTime = new UTCDateTime(Instant.now());
        return new Comment(id, ownerId, content, creationDateTime);
    }

    public static Comment createWithId(UUID id, UUID ownerId, CommentContent content, UTCDateTime creationDateTime) {
        return new Comment(id, ownerId, content, creationDateTime);
    }

    public UUID getId() {
        return id;
    }

    public UUID getOwnerId() {
        return ownerId;
    }

    public CommentContent getContent() {
        return content;
    }

    public UTCDateTime getCreationDateTime() {
        return creationDateTime;
    }
}
