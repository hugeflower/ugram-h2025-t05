package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.CommentResponse;
import com.app.ugram.domain.comment.Comment;

import java.util.List;

public class CommentMapper {
    public static CommentResponse from(Comment comment) {
        return new CommentResponse(
            comment.getId().toString(),
            comment.getOwnerId().toString(),
            comment.getContent().toString(),
            comment.getCreationDateTime().toString());
    }

    public static List<CommentResponse> from(List<Comment> comments) {
        return comments.stream().map(CommentMapper::from).toList();
    }
}
