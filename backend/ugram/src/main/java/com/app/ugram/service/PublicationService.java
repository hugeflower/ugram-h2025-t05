package com.app.ugram.service;

import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.utils.Url;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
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
        Url publicationPictureUrl = pictureUploadClient.uploadPublicationPicture(pictureData);
        publication.setPictureUrl(publicationPictureUrl);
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

    @Transactional
    public void deletePublicationById(UUID id) {
        publicationRepository.deleteById(id);
    }
    @Transactional
    public void deletePublicationByUserId(UUID userId) { publicationRepository.deleteByUserId(userId); }

    public List<Publication> getPublicationsByUserId(UUID userId, int page, int limit) {
        return publicationRepository.findByUserId(userId, page, limit);
    }

    public List<Publication> getPublicationsByDescription(String description, int page, int limit) {
        return publicationRepository.findByDescription(description, page, limit);
    }

    public List<Publication> getPublicationsByTag(String tagname, int page, int limit) {
        return publicationRepository.findByTag(tagname, page, limit);
    }

    public List<Publication> getPublicationFeed(int page, int limit) {
        return publicationRepository.findLatest(page, limit);
    }

}
