package com.app.ugram.api.publication.request;

import org.springframework.lang.Nullable;

import java.util.List;

public record PublicationRequest(
    String userId,
    String pictureUrl,
    @Nullable
    String description,
    @Nullable
    List<TagRequest> tags,
    @Nullable
    List<MentionRequest> mentions
) { }
