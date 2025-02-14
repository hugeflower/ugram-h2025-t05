package com.app.ugram.infrastructure.picture;

import com.app.ugram.domain.picture.PictureData;
import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.utils.Url;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.UUID;

@Component
public class InMemoryPictureUploadClient implements PictureUploadClient {

    private static final String UPLOAD_PATH = "ugram/src/main/resources/static/pictures";
    private static final String PROFILE_PICTURE_NAME = "profilePicture.jpg";

    @Override
    public Url uploadProfilePicture(PictureData pictureData) {
        return uploadPicture(pictureData, PROFILE_PICTURE_NAME);
    }

    @Override
    public Url uploadPublicationPicture(PublicationPictureData pictureData) {
        return uploadPicture(pictureData, pictureData.getPublicationId().toString());
    }

    private Url uploadPicture(PictureData pictureData, String fileName) {
        try {
            String formattedFilename = formatFileName(fileName);
            File picturesUploadFolder = getUploadFolder();
            File userUploadFolder = getUserFolder(pictureData.getUserId(), picturesUploadFolder);
            writePictureInMemory(pictureData, formattedFilename, userUploadFolder);

            return new Url("pictures/" + pictureData.getUserId().toString() + "/" + formattedFilename);
        } catch (IOException e) {
            return null;
        }
    }

    private static String formatFileName(String fileName) {
        return fileName + ".jpg";
    }

    private static void writePictureInMemory(PictureData pictureData, String fileName, File userUploadFolder) throws IOException {
        File fileToSave = new File(userUploadFolder, fileName);
        try (FileOutputStream fos = new FileOutputStream(fileToSave)) {
            fos.write(pictureData.getData());
        }
    }

    private static File getUserFolder(UUID userId, File picturesUploadFolder) {
        File userUploadFolder = new File(picturesUploadFolder, userId.toString());
        if (!userUploadFolder.exists()) {
            userUploadFolder.mkdir();
        }
        return userUploadFolder;
    }

    private File getUploadFolder() {
        File picturesUploadFolder = new File(UPLOAD_PATH);
        if (!picturesUploadFolder.exists()) {
            picturesUploadFolder.mkdir();
        }
        return picturesUploadFolder;
    }
}
