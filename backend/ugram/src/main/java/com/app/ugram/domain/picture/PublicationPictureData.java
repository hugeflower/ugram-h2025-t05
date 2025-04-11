package com.app.ugram.domain.picture;

import java.util.UUID;

public class PublicationPictureData extends PictureData {
    private final UUID publicationId;

    public PublicationPictureData(byte[] photoData, UUID userId, PictureType pictureType, UUID publicationId) {
        super(photoData, userId, pictureType);
        this.publicationId = publicationId;
    }

    public UUID getPublicationId() {
        return publicationId;
    }
}
