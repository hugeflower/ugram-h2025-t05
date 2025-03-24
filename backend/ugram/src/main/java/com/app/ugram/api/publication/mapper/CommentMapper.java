package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.CommentResponse;
import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.user.UserName;

import java.util.List;

public class CommentMapper {
    public static CommentResponse from(Comment comment, UserName userName) {
        return new CommentResponse(
            comment.getId().toString(),
            comment.getOwnerId().toString(),
            comment.getContent().toString(),
            userName.toString(),
            comment.getCreationDateTime().toString());
    }

    public static List<CommentResponse> from(List<Comment> comments, UserName userName) {
        return comments.stream().map(comment -> CommentMapper.from(comment, userName)).toList();
    }
}
