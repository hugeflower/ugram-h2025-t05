package com.app.ugram.service;

import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

@Service
public class PublicationService {
    private final PublicationRepository publicationRepository;
    private final PictureUploadClient pictureUploadClient;

    @Autowired
    public PublicationService(PublicationRepository publicationRepository, PictureUploadClient pictureUploadClient) {
        this.publicationRepository = publicationRepository;
        this.pictureUploadClient = pictureUploadClient;
    }

    @Transactional
    public void create(Publication publication, MultipartFile publicationPicture) throws IOException {
        PublicationPictureData pictureData = new PublicationPictureData(publicationPicture.getBytes(), publication.getId(), publication.getUserId());
        pictureUploadClient.uploadPublicationPicture(pictureData);
        publicationRepository.create(publication);
    }

    @Transactional
    public Publication getPublicationById(UUID id) {
        return publicationRepository.findById(id);
    }

    @Transactional

    public void updatePublication(Publication publication) {
        publicationRepository.update(publication);
    }
    public void deletePublicationById(UUID id) {
        publicationRepository.deleteById(id);
    }
}
