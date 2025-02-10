package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.TagRequest;
import com.app.ugram.domain.tag.Tag;

public class TagBuilder {
    public static Tag build(TagRequest request) {
        return Tag.createNew(request.name());
    }
}
