package com.app.ugram.infrastructure.tag;

import com.app.ugram.domain.tag.Tag;

public class TagModelMapper {
    public static TagModel from(Tag tag) {
        return new TagModel(
            tag.getId().toString(),
            tag.getPublicationId().toString(),
            tag.getName());
    }
}
