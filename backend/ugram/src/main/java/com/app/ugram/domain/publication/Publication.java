package com.app.ugram.domain.publication;

import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Url;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

public class Publication {
    private final UUID id;
    private final UUID userId;
    private final UserName userName;
    private Url pictureUrl;
    private final UTCDateTime creationDate;
    private Description description;
    private List<Tag> tags;
    private List<Mention> mentions;
    private List<Reaction> reactions;

    private Publication(UUID id, UUID userId, UserName userName, Description description,
                        List<Tag> tags, Url pictureUrl, List<Mention> mentions, List<Reaction> reactions, UTCDateTime creationDate) {
        this.id = id;
        this.userId = userId;
        this.userName = userName;
        this.description = description;
        this.tags = tags;
        this.pictureUrl = pictureUrl;
        this.mentions = mentions;
        this.reactions = reactions;
        this.creationDate = creationDate;
    }

    public static Publication createNew(UUID userId, UserName userName, Description description, List<Tag> tags, Url pictureUrl, List<Mention> mentions,
                                        UTCDateTime creationDate) {
        UUID id = UUID.randomUUID();
        List<Reaction> noReactions = List.of();
        return new Publication(id, userId, userName, description, tags, pictureUrl, mentions, noReactions, creationDate);
    }

    public static Publication createWithId(UUID id, UUID userId, UserName userName, Description description,
                                           List<Tag> tags, Url pictureUrl, List<Mention> mentions, List<Reaction> reactions,
                                           UTCDateTime creationDate) {
        return new Publication(id, userId, userName, description, tags, pictureUrl, mentions, reactions, creationDate);
    }

    public UUID getId() {
        return id;
    }

    public UUID getUserId() {
        return userId;
    }

    public UserName getUserName() {
        return userName;
    }

    public Description getDescription() {
        return description;
    }

    public void setDescription(Description description) {
        this.description = description;
    }

    public List<Tag> getTags() {
        return tags;
    }

    public void setTags(List<Tag> tags) {
        this.tags = tags;
    }

    public Url getPictureUrl() {
        return pictureUrl;
    }

    public List<Mention> getMentions() {
        return mentions;
    }

    public void setMentions(List<Mention> mentions) {
        this.mentions = mentions;
    }

    public UTCDateTime getCreationDate() {
        return creationDate;
    }

    public void setPictureUrl(Url pictureUrl) {
        this.pictureUrl = pictureUrl;
    }

    public List<Reaction> getReactions() {
        return reactions;
    }
}
