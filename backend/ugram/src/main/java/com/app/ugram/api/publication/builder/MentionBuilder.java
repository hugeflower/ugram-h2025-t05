package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.MentionRequest;
import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.user.UserName;

import java.util.UUID;

public class MentionBuilder {
    public static Mention build(MentionRequest request) {
        UUID userId = UUID.fromString(request.userId());
        UserName username = new UserName(request.username());
        UUID publicationId = UUID.fromString(request.publicationId());

        return Mention.create(userId, username, publicationId);
    }
}
