package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.TagRequest;
import com.app.ugram.domain.tag.Tag;

import java.util.UUID;

public class TagBuilder {
    public static Tag build(TagRequest request) {
        UUID publicationId = UUID.fromString(request.publicationId());

        return Tag.create(request.name(), publicationId);
    }
}
