package com.app.ugram.infrastructure.picture;

import com.app.ugram.domain.picture.PictureFile;
import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.utils.Url;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

@Component
public class InMemoryPictureUploadClient implements PictureUploadClient {

    private static final String UPLOAD_PATH = "ugram/src/main/resources/static/pictures";

    @Override
    public Url uploadPicture(PictureFile file) {
        try {
            File dir = new File(UPLOAD_PATH);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            File fileToSave = new File(UPLOAD_PATH, file.getOriginalName());
            try (FileOutputStream fos = new FileOutputStream(fileToSave)) {
                fos.write(file.getData());
            }

            return new Url("pictures/" + file.getOriginalName());
        } catch (IOException e) {
            return null;
        }
    }
}
