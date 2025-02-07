package com.app.ugram.api.photo;

import com.app.ugram.domain.photo.PictureFile;

import java.util.UUID;

public class PictureBuilder {
    public static PictureFile build(byte[] pictureData, UUID publicationId) {
        return new PictureFile(pictureData, publicationId);
    }
}
