package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.ReactionResponse;
import com.app.ugram.domain.reaction.Reaction;

import java.util.List;

public class ReactionMapper {
    public static ReactionResponse from(Reaction reaction) {
        return new ReactionResponse(
            reaction.getId().toString(),
            reaction.getOwnerId().toString(),
            reaction.getOwnerUsername().toString(),
            reaction.getCreationDateTime().toString()
        );
    }

    public static List<ReactionResponse> from(List<Reaction> reactions) {
        return reactions.stream().map(ReactionMapper::from).toList();
    }
}
