package com.app.ugram.domain.comment;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;

import java.time.Instant;
import java.util.UUID;

public class Comment {
    private final UUID id;
    private final UserName userName;
    private final CommentContent content;
    private final UTCDateTime creationDateTime;

    private Comment(UUID id, UserName userName, CommentContent content, UTCDateTime creationDateTime) {
        this.id = id;
        this.userName = userName;
        this.creationDateTime = creationDateTime;
        this.content = content;
    }

    public static Comment createNew(UserName userName, CommentContent content) {
        UUID id = UUID.randomUUID();
        UTCDateTime creationDateTime = new UTCDateTime(Instant.now());
        return new Comment(id, userName, content, creationDateTime);
    }

    public static Comment createWithId(UUID id, UserName userName, CommentContent content, UTCDateTime creationDateTime) {
        return new Comment(id, userName, content, creationDateTime);
    }

    public UUID getId() {
        return id;
    }

    public UserName getUserName() {
        return userName;
    }

    public CommentContent getContent() {
        return content;
    }

    public UTCDateTime getCreationDateTime() {
        return creationDateTime;
    }
}
