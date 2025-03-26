package com.app.ugram.infrastructure.comment;

import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.comment.CommentContent;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;

import java.time.Instant;
import java.util.UUID;

public class CommentModelMapper {
    public static CommentModel from(Comment comment) {
        return new CommentModel(
            comment.getId().toString(),
            comment.getUserName().toString(),
            comment.getContent().toString(),
            comment.getCreationDateTime().toString());
    }

    public static Comment from(CommentModel commentModel) {
        UUID id = UUID.fromString(commentModel.getId());
        UserName userName = new UserName(commentModel.getUserName());
        CommentContent content = new CommentContent(commentModel.getContent());
        UTCDateTime creationDateTime = new UTCDateTime(Instant.parse(commentModel.getCreationDateTime()));

        return Comment.createWithId(
            id,
            userName,
            content,
            creationDateTime);
    }
}
