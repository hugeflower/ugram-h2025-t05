package com.app.ugram.api.publication.builder;

import com.app.ugram.domain.reaction.Reaction;

import java.util.UUID;

public class ReactionBuilder {
    public static Reaction build(UUID ownerId, String username) {
        return Reaction.createNew(ownerId, username);
    }
}
