package com.app.ugram.api.publication.response;

public record MentionResponse(
    String id,
    String mentionedUserId,
    String username,
    String publicationId
) {
}
