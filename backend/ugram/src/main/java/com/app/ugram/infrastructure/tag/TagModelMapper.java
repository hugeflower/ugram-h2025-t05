package com.app.ugram.infrastructure.tag;

import com.app.ugram.domain.tag.Tag;

import java.util.UUID;

public class TagModelMapper {
    public static TagModel from(Tag tag) {
        return new TagModel(
            tag.getId().toString(),
            tag.getPublicationId().toString(),
            tag.getName());
    }

    public static Tag from(TagModel model) {
        UUID id = UUID.fromString(model.getId());
        UUID publicationId = UUID.fromString(model.getPublicationId());
        return Tag.createWithId(
            id,
            model.getName(),
            publicationId
        );
    }
}
