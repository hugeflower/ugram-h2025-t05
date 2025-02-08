package com.app.ugram.domain.tag;

import java.util.UUID;

public class Tag {
    private final UUID id;
    private final String name;
    private final UUID publicationId;

    private Tag(UUID id, String name, UUID publicationId) {
        this.id = id;
        this.name = name;
        this.publicationId = publicationId;
    }

    public static Tag createNew(String name, UUID publicationId) {
        UUID id = UUID.randomUUID();
        return new Tag(id, name, publicationId);
    }

    public static Tag createWithId(UUID id, String name, UUID publicationId) {
        return new Tag(id, name, publicationId);
    }

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public UUID getPublicationId() {
        return publicationId;
    }
}
