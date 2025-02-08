package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.MentionResponse;
import com.app.ugram.domain.mention.Mention;

import java.util.List;

public class MentionMapper {
    public static MentionResponse from(Mention mention) {
        return new MentionResponse(
            mention.getId().toString(),
            mention.getMentionedUserId().toString(),
            mention.getUsername().toString(),
            mention.getPublicationId().toString());
    }

    public static List<MentionResponse> from(List<Mention> mentions) {
        return mentions.stream().map(MentionMapper::from).toList();
    }
}
