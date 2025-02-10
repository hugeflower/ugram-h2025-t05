package com.app.ugram.api.publication.request;

import org.springframework.lang.Nullable;

import java.util.List;

public record PublicationRequest(
    @Nullable
    String description,
    @Nullable
    List<TagRequest> tags,
    @Nullable
    List<MentionRequest> mentions
) {
}
