package com.app.ugram.domain.picture;

import java.util.UUID;

public class PictureData {

    private final byte[] data;
    private final UUID userId;
    private final PictureType pictureType;

    public PictureData(byte[] photoData, UUID userId, PictureType pictureType) {
        this.data = photoData;
        this.userId = userId;
        this.pictureType = pictureType;
    }

    public byte[] getData() {
        return data;
    }

    public UUID getUserId() {
        return userId;
    }

    public PictureType getPictureType() {
        return pictureType;
    }
}
