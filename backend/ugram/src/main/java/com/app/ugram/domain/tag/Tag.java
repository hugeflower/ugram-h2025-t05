package com.app.ugram.domain.tag;

import java.util.UUID;

public class Tag {
    private final UUID id;
    private final String name;

    private Tag(UUID id, String name) {
        if (name.length() > 20 || name.isEmpty()) {
            throw new IllegalArgumentException("Invalid Tag (max length 20)");
        }
        this.id = id;
        this.name = name;
    }

    public static Tag createNew(String name) {
        UUID id = UUID.randomUUID();
        return new Tag(id, name);
    }

    public static Tag createWithId(UUID id, String name) {
        return new Tag(id, name);
    }

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

}
