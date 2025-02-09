package com.app.ugram.api.picture;

import com.app.ugram.domain.picture.PictureFile;

import java.util.UUID;

public class PictureBuilder {
    public static PictureFile build(byte[] pictureData, String userId, String originalFilename) {
        return new PictureFile(pictureData, UUID.fromString(userId), originalFilename);
    }
}
