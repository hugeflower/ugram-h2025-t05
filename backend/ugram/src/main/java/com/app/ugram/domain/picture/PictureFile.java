package com.app.ugram.domain.picture;

import java.util.UUID;

public class PictureFile {

    private final String originalName;
    private byte[] data;
    private UUID userId;

    public PictureFile(byte[] photoData, UUID userId, String originalName) {
        this.originalName = originalName;
        this.data = photoData;
        this.userId = userId;
    }

    public byte[] getData() {
        return data;
    }

    public String getOriginalName() {
        return originalName;
    }

    public UUID getUserId() {
        return userId;
    }
}
