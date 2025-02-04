package com.app.ugram.api.publication.request;

public record MentionRequest(
    String userId,
    String username,
    String publicationId
) { }
