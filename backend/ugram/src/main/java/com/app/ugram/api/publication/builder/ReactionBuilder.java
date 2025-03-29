package com.app.ugram.api.publication.builder;

import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.user.UserName;

import java.util.UUID;

public class ReactionBuilder {
    public static Reaction build(UUID ownerId, UserName username) {
        return Reaction.createNew(ownerId, username);
    }
}
