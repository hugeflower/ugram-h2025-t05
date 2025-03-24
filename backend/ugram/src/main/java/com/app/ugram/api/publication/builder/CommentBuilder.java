package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.CommentRequest;
import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.comment.CommentContent;

import java.util.UUID;

public class CommentBuilder {
    public static Comment build(CommentRequest request, UUID ownerId) {
        CommentContent content = new CommentContent(request.content());

        return Comment.createNew(
            ownerId,
            content
        );
    }
}
