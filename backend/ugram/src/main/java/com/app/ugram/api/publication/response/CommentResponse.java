package com.app.ugram.api.publication.response;

public record CommentResponse(String id, String ownerId, String content,String userName, String creationDateTime) {
}
