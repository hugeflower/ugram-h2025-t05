package com.app.ugram.infrastructure.photo;

import com.app.ugram.domain.photo.PictureFile;
import com.app.ugram.domain.photo.PictureUploadClient;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

@Component
public class InMemoryPictureUploadClient implements PictureUploadClient {

    private static final String UPLOAD_PATH = "ugram/src/main/resources/static/upload";

    @Override
    public String uploadPicture(PictureFile file) {
        try {
            File fileToSave = new File(UPLOAD_PATH, file.getOriginalName());
            try (FileOutputStream fos = new FileOutputStream(fileToSave)) {
                fos.write(file.getData());
            }

            return  "upload/" + file.getOriginalName();
        } catch (IOException e) {
            return null;
        }
    }
}
