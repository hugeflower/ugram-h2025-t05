package com.app.ugram.domain.tag;

import java.util.UUID;

public class Tag {
    private UUID id;
    private String name;
    private UUID publicationId;

    private Tag(UUID id, String name, UUID publicationId) {
        this.id = id;
        this.name = name;
        this.publicationId = publicationId;
    }

    public static Tag create(String name, UUID publicationId) {
        UUID id = UUID.randomUUID();
        return new Tag(id, name, publicationId);
    }

    public static Tag rebuild(UUID id, String name, UUID publicationId) {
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
