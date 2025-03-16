package com.app.ugram.service;

import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.utils.Url;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class S3PictureService {
    private final PictureUploadClient client;

    @Autowired
    public S3PictureService(PictureUploadClient client) {
        this.client = client;
    }

    public Url uploadFile(PublicationPictureData pictureData) throws IOException {
        return client.uploadPublicationPicture(pictureData);
    }

    public void deleteFile(Url resourceUrl) throws IOException {
        client.deletePublicationPicture(resourceUrl);
    }
}
