package com.app.ugram.domain.photo;

import java.util.UUID;

public class PictureFile {

    private final String originalName;
    private byte[] data;
    private UUID publicationId;

    public PictureFile(byte[] photoData, UUID publicationId, String originalName) {
        this.originalName = originalName;
        this.data = photoData;
        this.publicationId = publicationId;
    }

    public byte[] getData() {
        return data;
    }

    public String getOriginalName() {
        return originalName;
    }
}
