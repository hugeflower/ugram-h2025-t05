package com.app.ugram.infrastructure.mention;

import com.app.ugram.domain.mention.Mention;

public class MentionModelMapper {
    public static MentionModel from(Mention mention) {
        return new MentionModel(
            mention.getId().toString(),
            mention.getPublicationId().toString(),
            mention.getUserId().toString(),
            mention.getUsername().toString()
        );
    }
}
