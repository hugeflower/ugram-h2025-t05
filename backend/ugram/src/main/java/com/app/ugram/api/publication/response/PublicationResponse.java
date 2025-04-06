package com.app.ugram.api.publication.response;

import java.util.List;

public record PublicationResponse(
    String id,
    String userId,
    String username,
    String description,
    String pictureUrl,
    String thumbnailUrl,
    List<TagResponse> tags,
    List<MentionResponse> mentions,
    List<CommentResponse> comments,
    List<ReactionResponse> reactions,
    String creationDate) {
}
