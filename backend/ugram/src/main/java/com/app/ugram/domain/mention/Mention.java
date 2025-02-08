package com.app.ugram.domain.mention;

import com.app.ugram.domain.user.UserName;

import java.util.UUID;

public class Mention {
    private final UUID id;
    private final UUID mentionedUserId;
    private final UserName username;

    private Mention(UUID id, UUID mentionedUserId, UserName username) {
        this.id = id;
        this.mentionedUserId = mentionedUserId;
        this.username = username;
    }

    public static Mention createNew(UUID mentionedUserId, UserName username) {
        UUID id = UUID.randomUUID();
        return new Mention(id, mentionedUserId, username);
    }

    public static Mention createWithId(UUID id, UUID mentionedUserId, UserName username) {
        return new Mention(id, mentionedUserId, username);
    }

    public UUID getId() {
        return id;
    }

    public UUID getMentionedUserId() {
        return mentionedUserId;
    }

    public UserName getUsername() {
        return username;
    }
}
