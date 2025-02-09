package com.app.ugram.api.picture;

import com.app.ugram.domain.picture.PictureFile;

import java.util.UUID;

public class PictureBuilder {
    public static PictureFile build(byte[] pictureData, UUID publicationId, String originalFilename) {
        return new PictureFile(pictureData, publicationId, originalFilename);
    }
}
