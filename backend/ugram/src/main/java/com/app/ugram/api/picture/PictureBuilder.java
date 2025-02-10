package com.app.ugram.api.picture;

import com.app.ugram.domain.picture.PictureData;

import java.util.UUID;

public class PictureBuilder {
    public static PictureData build(byte[] pictureData, String userId) {
        return new PictureData(pictureData, UUID.fromString(userId));
    }
}
