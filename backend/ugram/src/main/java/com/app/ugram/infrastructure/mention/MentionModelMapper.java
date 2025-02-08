package com.app.ugram.infrastructure.mention;

import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.user.UserName;

import java.util.UUID;

public class MentionModelMapper {
    public static MentionModel from(Mention mention) {
        return new MentionModel(
            mention.getId().toString(),
            mention.getPublicationId().toString(),
            mention.getMentionedUserId().toString(),
            mention.getUsername().toString()
        );
    }

    public static Mention from(MentionModel model) {
        UUID id = UUID.fromString(model.getId());
        UUID publicationId = UUID.fromString(model.getPublicationId());
        UserName username = new UserName(model.getUsername());
        UUID mentionedUserId = UUID.fromString(model.getMentionedUserId());

        return Mention.createWithId(
            id,
            mentionedUserId,
            username,
            publicationId
        );
    }
}
