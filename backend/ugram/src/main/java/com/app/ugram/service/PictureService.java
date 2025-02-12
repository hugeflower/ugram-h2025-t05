package com.app.ugram.service;

import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PictureData;
import com.app.ugram.domain.user.User;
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

    public Url uploadProfilePicture(PictureData picture) {
        Url profilePictureUrl = pictureUploadClient.uploadProfilePicture(picture);
        User user = repository.findById(picture.getUserId());
        user.setProfilePictureUrl(profilePictureUrl);
        repository.update(user);
        return profilePictureUrl;
    }
}
