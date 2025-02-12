package com.app.ugram.api.picture;

import com.app.ugram.domain.picture.PictureData;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

public class PictureBuilder {
    public static PictureData build(MultipartFile pictureData, String userId) throws IOException {
        return new PictureData(pictureData.getBytes(), UUID.fromString(userId));
    }
}
