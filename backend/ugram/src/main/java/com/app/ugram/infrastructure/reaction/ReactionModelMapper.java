package com.app.ugram.infrastructure.reaction;

import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;

import java.time.Instant;
import java.util.UUID;

public class ReactionModelMapper {
    public static ReactionModel from(Reaction reaction) {
        return new ReactionModel(
            reaction.getId().toString(),
            reaction.getOwnerId().toString(),
            reaction.getOwnerUsername().toString(),
            reaction.getCreationDateTime().toString());
    }

    public static Reaction from(ReactionModel reactionModel) {
        UUID id = UUID.fromString(reactionModel.getId());
        UUID ownerId = UUID.fromString(reactionModel.getOwnerId());
        UserName ownerUsername = new UserName(reactionModel.getOwnerUsername());
        UTCDateTime creationDateTime = new UTCDateTime(Instant.parse(reactionModel.getCreationDateTime()));

        return Reaction.createWithId(id, ownerId, ownerUsername, creationDateTime);
    }
}
