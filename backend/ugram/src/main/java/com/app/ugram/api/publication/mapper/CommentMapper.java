package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.CommentResponse;
import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.user.UserName;

import java.util.List;

public class CommentMapper {
    public static CommentResponse from(Comment comment) {
        return new CommentResponse(
            comment.getId().toString(),
            comment.getUserName().toString(),
            comment.getContent().toString(),
            comment.getCreationDateTime().toString());
    }

    public static List<CommentResponse> from(List<Comment> comments, UserName userName) {
        return comments.stream().map(CommentMapper::from).toList();
    }
}
