package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.MentionRequest;
import com.app.ugram.api.publication.request.PublicationRequest;
import com.app.ugram.api.publication.request.TagRequest;
import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.publication.Description;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.utils.Url;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class PublicationBuilder {
    public static Publication build(PublicationRequest request) {
        Publication publication = buildWithoutTagsAndMentions(request);
        UUID publicationId = publication.getId();

        List<Tag> tags = buildTags(request.tags(), publicationId);
        List<Mention> mentions = buildMentions(request.mentions(), publicationId);

        publication.setTags(tags);
        publication.setMentions(mentions);

        return publication;
    }

    private static Publication buildWithoutTagsAndMentions(PublicationRequest request) {
        UUID userId = UUID.fromString(request.userId());
        Url pictureUrl = new Url(null); // todo add picture url from aws s3 after upload
        Description description = new Description(request.description());

        UTCDateTime creationDate = new UTCDateTime(Instant.now());

        return Publication.createNew(userId, description, null, pictureUrl, null, creationDate);
    }

    private static List<Tag> buildTags(List<TagRequest> tags, UUID publicationId) {
        return tags.stream()
            .map(tagRequest -> TagBuilder.build(tagRequest, publicationId))
            .toList();
    }

    private static List<Mention> buildMentions(List<MentionRequest> mentions, UUID publicationId) {
        return mentions.stream()
            .map(mentionRequest -> MentionBuilder.build(mentionRequest, publicationId))
            .toList();
    }
}

