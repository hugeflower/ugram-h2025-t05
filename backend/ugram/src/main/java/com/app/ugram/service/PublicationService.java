package com.app.ugram.service;

import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.exceptions.publication.UpdatingForbiddenPublicationException;
import com.app.ugram.domain.notification.Notification;
import com.app.ugram.domain.notification.NotificationType;
import com.app.ugram.domain.picture.PictureFactory;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.utils.Url;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class PublicationService {
    private final PublicationRepository publicationRepository;
    private final S3PictureService s3PictureService;
    private final NotificationService notificationService;
    private final UserService userService;

    @Autowired
    public PublicationService(PublicationRepository publicationRepository,
                              S3PictureService s3PictureService,
                              NotificationService notificationService,
                              UserService userService) {
        this.publicationRepository = publicationRepository;
        this.s3PictureService = s3PictureService;
        this.notificationService = notificationService;
        this.userService = userService;
    }

    @Transactional
    public void create(Publication publication, MultipartFile publicationPicture) throws IOException {
        PublicationPictureData originalPictureData = PictureFactory.createOriginalPictureData(publicationPicture, publication.getUserId(), publication.getId());
        PublicationPictureData croppedPictureData = PictureFactory.createCroppedPictureData(publicationPicture, publication.getUserId(), publication.getId());
        Url resourceUrl = s3PictureService.uploadFile(originalPictureData);
        Url thumbnailUrl = s3PictureService.uploadFile(croppedPictureData);
        publication.setPictureUrl(resourceUrl);
        publication.setThumbnailUrl(thumbnailUrl);
        publicationRepository.create(publication);
    }

    @Transactional
    public Publication getPublicationById(UUID id) {
        return publicationRepository.findById(id);
    }

    @Transactional
    public void updatePublication(Publication publication) {
        User currentUser = userService.getCurrentUser();
        if (!publication.getUserId().equals(currentUser.getId())) {
            throw new UpdatingForbiddenPublicationException();
        }
        publicationRepository.update(publication);
    }

    @Transactional
    public void deletePublicationById(UUID id) throws IOException {
        Publication publication = publicationRepository.findById(id);
        User currentUser = userService.getCurrentUser();
        if (!publication.getUserId().equals(currentUser.getId())) {
            throw new UpdatingForbiddenPublicationException();
        }
        s3PictureService.deleteFile(publication.getPictureUrl());
        notificationService.deleteNotificationByPublicationId(id);
        publicationRepository.deleteById(id);
    }

    @Transactional
    public void deletePublicationsByUserId(UUID userId) {
        publicationRepository.findAllByUserId(userId).forEach(publication ->
            notificationService.deleteNotificationByPublicationId(publication.getId())
        );
        publicationRepository.deleteByUserId(userId);
    }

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
        Notification notification = buildCommentNotification(comment, publicationId);
        notificationService.createNotification(notification);
    }

    @Transactional
    public void addReaction(Reaction reaction, UUID publicationId, UUID userId) {
        Publication publication = getPublicationById(publicationId);
        if (!isAlreadyLikedByCurrentUser(publication.getReactions(), userId)) {
            publicationRepository.addReaction(reaction, publicationId);
            Notification notification = buildReactionNotification(reaction, publicationId);
            notificationService.createNotification(notification);
        }
    }

    private Notification buildCommentNotification(Comment comment, UUID publicationId) {
        return Notification.createNew(
            getPublicationById(publicationId).getUserId(),
            publicationId,
            comment.getUserName(),
            NotificationType.COMMENT
        );
    }

    private Notification buildReactionNotification(Reaction reaction, UUID publicationId) {
        return Notification.createNew(
            getPublicationById(publicationId).getUserId(),
            publicationId,
            reaction.getOwnerUsername(),
            NotificationType.REACTION
        );
    }

    private boolean isAlreadyLikedByCurrentUser(List<Reaction> reactions, UUID userId) {
        return reactions.stream().anyMatch(reaction -> reaction.getOwnerId().equals(userId));
    }

    public List<String> getDescriptionSuggestionByDesc(String description, int limit) {
        List<Publication> publications = publicationRepository.findByDescription(description,0, limit);
        List<String> suggestions = new ArrayList<>();
        for (Publication publication : publications) {
            if (!suggestions.contains(publication.getDescription().toString())) {
                suggestions.add(publication.getDescription().toString());
            }
        }
        return suggestions;
    }
}
