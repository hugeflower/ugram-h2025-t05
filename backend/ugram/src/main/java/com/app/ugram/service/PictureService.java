package com.app.ugram.service;

import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PictureFile;
import com.app.ugram.domain.user.UserRepository;
import com.app.ugram.domain.utils.Url;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PictureService {
    private final PictureUploadClient pictureUploadClient;
    private final UserRepository repository;

    @Autowired
    public PictureService(PictureUploadClient photoUploadClient, UserRepository repository) {
        this.pictureUploadClient = photoUploadClient;
        this.repository = repository;
    }

    public Url uploadProfilePicture(PictureFile picture) {
        Url profilePictureUrl = pictureUploadClient.uploadPicture(picture);
        // User user = repository.findById(picture.getUserId());
        // user.updateProfilePictureUrl(profilePictureUrl);
        // repository.save(user);
        return profilePictureUrl;
    }
}
