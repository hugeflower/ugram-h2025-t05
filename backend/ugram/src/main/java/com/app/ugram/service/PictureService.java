package com.app.ugram.service;

import com.app.ugram.domain.photo.PictureUploadClient;
import com.app.ugram.domain.photo.PictureFile;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PictureService {
    private final PictureUploadClient pictureUploadClient;
    // private final PublicationRepository repository;

    @Autowired
    public PictureService(PictureUploadClient photoUploadClient) {
        this.pictureUploadClient = photoUploadClient;
    }

    public String uploadProfilePicture(PictureFile picture) {
        return pictureUploadClient.uploadPicture(picture);
    }
}
