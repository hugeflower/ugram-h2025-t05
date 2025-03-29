package com.app.ugram.infrastructure.reaction;

import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.time.UTCDateTime;

import java.time.Instant;
import java.util.UUID;

public class ReactionModelMapper {
    public static ReactionModel from(Reaction reaction) {
        return new ReactionModel(
            reaction.getId().toString(),
            reaction.getOwnerId().toString(),
            reaction.getOwnerUsername(),
            reaction.getCreationDateTime().toString());
    }

    public static Reaction from(ReactionModel reactionModel) {
        UUID id = UUID.fromString(reactionModel.getId());
        UUID ownerId = UUID.fromString(reactionModel.getOwnerId());
        UTCDateTime creationDateTime = new UTCDateTime(Instant.parse(reactionModel.getCreationDateTime()));

        return Reaction.createWithId(id, ownerId, reactionModel.getOwnerUsername(), creationDateTime);
    }
}
