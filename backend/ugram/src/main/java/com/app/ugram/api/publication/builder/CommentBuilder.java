package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.CommentRequest;
import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.comment.CommentContent;
import com.app.ugram.domain.user.UserName;

public class CommentBuilder {
    public static Comment build(CommentRequest request, UserName userName) {
        CommentContent content = new CommentContent(request.content());

        return Comment.createNew(
            userName,
            content
        );
    }
}
