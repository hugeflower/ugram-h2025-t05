package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.PublicationRequest;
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
        UUID userId = UUID.fromString(request.userId());
        Url pictureUrl = new Url(null); // todo add picture url from aws s3 after upload
        Description description = new Description(request.description());
        UTCDateTime creationDate = new UTCDateTime(Instant.now());

        List<Tag> tags = request.tags()
            .stream()
            .map(TagBuilder::build)
            .toList();

        List<Mention> mentions = request.mentions()
            .stream()
            .map(MentionBuilder::build)
            .toList();

        return Publication.createNew(userId, description, tags, pictureUrl, mentions, creationDate);
    }
}

