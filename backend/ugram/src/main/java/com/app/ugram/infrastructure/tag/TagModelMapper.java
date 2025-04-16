package com.app.ugram.infrastructure.tag;

import com.app.ugram.domain.tag.Tag;

import java.util.UUID;

public class TagModelMapper {
    public static TagModel from(Tag tag) {
        return new TagModel(
            tag.getId().toString(),
            tag.getName().toLowerCase());
    }

    public static Tag from(TagModel model) {
        UUID id = UUID.fromString(model.getId());
        return Tag.createWithId(
            id,
            model.getName()
        );
    }
}
