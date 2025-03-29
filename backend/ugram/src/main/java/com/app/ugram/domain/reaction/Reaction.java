package com.app.ugram.domain.reaction;

import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;

import java.time.Instant;
import java.util.UUID;

public class Reaction {
    private final UUID id;
    private final UUID ownerId;
    private final UserName ownerUsername;
    private final UTCDateTime creationDateTime;

    private Reaction(UUID id, UUID ownerId, UserName ownerUsername, UTCDateTime creationDateTime) {
        this.id = id;
        this.ownerId = ownerId;
        this.ownerUsername = ownerUsername;
        this.creationDateTime = creationDateTime;
    }

    public static Reaction createNew(UUID ownerId, UserName ownerUsername) {
        UUID id = UUID.randomUUID();
        UTCDateTime creationDateTime = new UTCDateTime(Instant.now());
        return new Reaction(id, ownerId, ownerUsername , creationDateTime);
    }

    public static Reaction createWithId(UUID id, UUID ownerId, UserName ownerUsername, UTCDateTime creationDateTime) {
        return new Reaction(id, ownerId, ownerUsername, creationDateTime);
    }

    public UUID getId() {
        return id;
    }

    public UUID getOwnerId() {
        return ownerId;
    }

    public UTCDateTime getCreationDateTime() {
        return creationDateTime;
    }

    public UserName getOwnerUsername() {
        return ownerUsername;
    }
}
