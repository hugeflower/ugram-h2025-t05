package com.app.ugram.service;

import com.app.ugram.domain.photo.PhotoUploadClient;
import com.app.ugram.domain.photo.PictureFile;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PhotoService {
    private final PhotoUploadClient photoUploadClient;
    // private final PublicationRepository repository;

    @Autowired
    public PhotoService(PhotoUploadClient photoUploadClient) { this.photoUploadClient = photoUploadClient; }


    public String uploadPicture(PictureFile picture) {
        return photoUploadClient.uploadPhoto(picture);
    }
}
