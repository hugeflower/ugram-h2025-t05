package com.app.ugram.api.publication.builder;

import com.app.ugram.api.publication.request.MentionRequest;
import com.app.ugram.api.publication.request.PublicationRequest;
import com.app.ugram.api.publication.request.TagRequest;
import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.publication.Description;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.utils.Url;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class PublicationBuilder {

    static PictureUploadClient pictureUploadClient;

    public static Publication build(PublicationRequest request, MultipartFile pictureData) throws IOException {
        UUID publicationId = UUID.randomUUID();
        UUID userId = UUID.randomUUID(); // todo: get from authentication when it is implemented
        Url pictureUrl = uploadPicture(pictureData, userId, publicationId); // todo add picture url from aws s3 after upload
        Description description = new Description(request.description());
        UTCDateTime creationDate = new UTCDateTime(Instant.now());
        List<Tag> tags = buildTags(request.tags());
        List<Mention> mentions = buildMentions(request.mentions());

        return Publication.createWithId(publicationId ,userId, description, tags, pictureUrl, mentions, creationDate);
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

    private static Url uploadPicture(MultipartFile pictureData, UUID userId, UUID publicationId) throws IOException {
        PublicationPictureData publicationPictureData = new PublicationPictureData(pictureData.getBytes(), userId, publicationId);
        return pictureUploadClient.uploadPublicationPicture(publicationPictureData);
    }
}

