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
//        UUID userId = UUID.randomUUID(); // todo: get from authentication when it is implemented
        UUID userId = UUID.fromString("e2894a7a-a125-4826-8902-0b3557c3326f"); // nyxthara
        Url pictureUrl = new Url(
            "https://surl.li/slxjpn"); // todo : refactor apres la pr de hugo pour la gestion des images
        Description description = new Description(request.description());
        UTCDateTime creationDate = new UTCDateTime(Instant.now());
        List<Tag> tags = buildTags(request.tags());
        List<Mention> mentions = buildMentions(request.mentions());

        return Publication.createNew(userId, description, tags, pictureUrl, mentions, creationDate);
    }

    public static void updateFields(Publication publication, PublicationRequest request) {
        Description description = new Description(request.description());
        List<Tag> tags = buildTags(request.tags());
        List<Mention> mentions = buildMentions(request.mentions());

        publication.setDescription(description);
        publication.setTags(tags);
        publication.setMentions(mentions);
    }

    private static List<Tag> buildTags(List<TagRequest> tags) {
        return tags.stream()
            .map(TagBuilder::build)
            .toList();
    }

    private static List<Mention> buildMentions(List<MentionRequest> mentions) {
        return mentions.stream()
            .map(MentionBuilder::build)
            .toList();
    }
}

