package com.app.ugram.service;

import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.utils.Url;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service
public class PublicationService {
    private final PublicationRepository publicationRepository;
    private final S3PictureService s3PictureService;

    @Autowired
    public PublicationService(PublicationRepository publicationRepository, S3PictureService s3PictureService) {
        this.publicationRepository = publicationRepository;
        this.s3PictureService = s3PictureService;
    }

    @Transactional
    public void create(Publication publication, MultipartFile publicationPicture) throws IOException {
        PublicationPictureData pictureData = new PublicationPictureData(publicationPicture.getBytes(), publication.getId(), publication.getUserId());
        Url resourceUrl = s3PictureService.uploadFile(pictureData);
        publication.setPictureUrl(resourceUrl);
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
    public void deletePublicationById(UUID id) throws IOException {
        Publication publication = publicationRepository.findById(id);
        s3PictureService.deleteFile(publication.getPictureUrl());
        publicationRepository.deleteById(id);
    }

    @Transactional
    public void deletePublicationsByUserId(UUID userId) {
        publicationRepository.deleteByUserId(userId);
    } // todo delete picture from s3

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

    @Transactional
    public void addComment(Comment comment, UUID publicationId) {
        publicationRepository.addComment(comment, publicationId);
    }

    @Transactional
    public void addReaction(Reaction reaction, UUID publicationId, UUID userId) {
        Publication publication = getPublicationById(publicationId);
        boolean alreadyLikedByCurrentUser = publication.getReactions().stream()
            .anyMatch(publicationReaction -> publicationReaction.getOwnerId().equals(userId));
        if (!alreadyLikedByCurrentUser) {
            publicationRepository.addReaction(reaction, publicationId);
        }
    }

}
