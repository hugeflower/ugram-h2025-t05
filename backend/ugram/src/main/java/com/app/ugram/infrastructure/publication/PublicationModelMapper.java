package com.app.ugram.infrastructure.publication;

import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.publication.Description;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.utils.Url;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class PublicationModelMapper {
    public static PublicationModel from(Publication publication) {
        return new PublicationModel(
            publication.getId().toString(),
            publication.getUserId().toString(),
            publication.getDescription().toString(),
            publication.getPictureUrl().toString(),
            publication.getCreationDate().toString()
        );
    }

    public static Publication from(PublicationModel model) {
        UUID id = UUID.fromString(model.getId());
        UUID userId = UUID.fromString(model.getUserId());
        Description description = new Description(model.getDescription());
        Url pictureUrl = new Url(model.getPictureUrl());
        UTCDateTime creationDate = new UTCDateTime(Instant.parse(model.getCreationDate()));
        List<Tag> tags = null;
        List<Mention> mentions = null;

        return Publication.createWithId(
            id,
            userId,
            description,
            tags,
            pictureUrl,
            mentions,
            creationDate
        );
    }
}
