package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.TagResponse;
import com.app.ugram.domain.tag.Tag;

import java.util.List;

public class TagMapper {
    public static TagResponse from(Tag tag) {
        return new TagResponse(
            tag.getId().toString(),
            tag.getName(),
            tag.getPublicationId().toString());
    }

    public static List<TagResponse> from(List<Tag> tags) {
        return tags.stream().map(TagMapper::from).toList();
    }
}
