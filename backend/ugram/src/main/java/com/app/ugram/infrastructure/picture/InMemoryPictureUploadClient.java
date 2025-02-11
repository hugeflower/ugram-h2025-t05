package com.app.ugram.infrastructure.picture;

import com.app.ugram.domain.picture.PictureData;
import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.utils.Url;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

@Component
public class InMemoryPictureUploadClient implements PictureUploadClient {

    private static final String UPLOAD_PATH = "ugram/src/main/resources/static/pictures";
    private static final String PROFILE_PICTURE_NAME = "profilePicture";

    @Override
    public Url uploadProfilePicture(PictureData pictureData) {
        return uploadPicture(pictureData, PROFILE_PICTURE_NAME);
    }

    @Override
    public Url uploadPublicationPicture(PublicationPictureData pictureData) {
        return uploadPicture(pictureData, pictureData.getPublicationIdString());
    }

    private Url uploadPicture(PictureData pictureData, String fileName) {
        try {
            File picturesUploadFolder = new File(UPLOAD_PATH);
            if (!picturesUploadFolder.exists()) {
                picturesUploadFolder.mkdirs();
            }

            File userUploadFolder = new File(picturesUploadFolder, pictureData.getUserId().toString());
            if (!userUploadFolder.exists()) {
                picturesUploadFolder.mkdirs();
            }

            File fileToSave = new File(userUploadFolder, fileName);
            try (FileOutputStream fos = new FileOutputStream(fileToSave)) {
                fos.write(pictureData.getData());
            }

            return new Url("pictures/" + pictureData.getUserId().toString() + fileName);
        } catch (IOException e) {
            return null;
        }
    }
}
