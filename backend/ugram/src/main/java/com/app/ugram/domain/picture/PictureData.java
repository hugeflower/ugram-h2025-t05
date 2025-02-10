package com.app.ugram.domain.picture;

import java.util.UUID;

public class PictureData {

    private final byte[] data;
    private final UUID userId;

    public PictureData(byte[] photoData, UUID userId) {
        this.data = photoData;
        this.userId = userId;
    }

    public byte[] getData() {
        return data;
    }

    public String getUserIdString() {
        return userId.toString();
    }

    public UUID getUserId() {
        return userId;
    }
}
