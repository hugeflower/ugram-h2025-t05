package com.app.ugram.domain.reaction;

import com.app.ugram.domain.time.UTCDateTime;

import java.time.Instant;
import java.util.UUID;

public class Reaction {
    private final UUID id;
    private final UUID ownerId;
    private final UTCDateTime creationDateTime;

    private Reaction(UUID id, UUID ownerId, UTCDateTime creationDateTime) {
        this.id = id;
        this.ownerId = ownerId;
        this.creationDateTime = creationDateTime;
    }

    public static Reaction createNew(UUID ownerId) {
        UUID id = UUID.randomUUID();
        UTCDateTime creationDateTime = new UTCDateTime(Instant.now());
        return new Reaction(id, ownerId, creationDateTime);
    }

    public static Reaction createWithId(UUID id, UUID ownerId, UTCDateTime creationDateTime) {
        return new Reaction(id, ownerId, creationDateTime);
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
}
