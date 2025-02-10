package com.app.ugram.domain.picture;

import java.util.UUID;

public class PublicationPictureData extends PictureData {
    private final UUID publicationId;

    public PublicationPictureData(byte[] photoData, UUID publicationId, UUID userId) {
        super(photoData, userId);
        this.publicationId = publicationId;
    }

    public String getPublicationIdString() {
        return publicationId.toString();
    }
}
