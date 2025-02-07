package com.app.ugram.domain.photo;

import java.util.UUID;

public class PictureFile {

    private byte[] data;
    private UUID publicationId;

    public PictureFile(byte[] pictureData, UUID publicationId) {
        this.data = pictureData;
        this.publicationId = publicationId;
    }
}
