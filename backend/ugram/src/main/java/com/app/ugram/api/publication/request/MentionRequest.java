package com.app.ugram.api.publication.request;

public record MentionRequest(
    String mentionedUserId,
    String username
) {
}
