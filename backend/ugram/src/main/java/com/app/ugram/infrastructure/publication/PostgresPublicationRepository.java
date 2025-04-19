package com.app.ugram.infrastructure.publication;

import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.exceptions.publication.PublicationNotFoundException;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.infrastructure.reaction.ReactionModel;
import com.app.ugram.infrastructure.reaction.ReactionModelMapper;
import com.app.ugram.infrastructure.comment.CommentModel;
import com.app.ugram.infrastructure.comment.CommentModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;

@Component
public class PostgresPublicationRepository implements PublicationRepository {
    private final PostgresPublicationClient client;

    @Autowired
    public PostgresPublicationRepository(PostgresPublicationClient postgresPublicationClient) {
        this.client = postgresPublicationClient;
    }

    @Override
    public void create(Publication publication) {
        PublicationModel model = PublicationModelMapper.from(publication);
        client.save(model);
    }

    @Override
    public Publication findById(UUID id) {
        PublicationModel model = client
            .findById(id.toString())
            .orElse(null);

        if (model == null) {
            throw new PublicationNotFoundException(id);
        }

        return PublicationModelMapper.from(model);
    }

    @Override
    public void update(Publication publication) {
        PublicationModel model = PublicationModelMapper.from(publication);
        client.save(model);
    }

    public void deleteById(UUID id) {
        if (client.findById(id.toString()).isEmpty()) {
            throw new PublicationNotFoundException(id);
        }
        client.deleteById(id.toString());
    }

    public void deleteByUserId(UUID userId) {
        client.deleteByUserId(userId.toString());
    }

    @Override
    public List<Publication> findByUserId(UUID userId, int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("creationDate").descending());
        List<PublicationModel> models = client.findByUserId(userId.toString(), pageable);
        if (models.isEmpty()) {
            return List.of();
        }

        return PublicationModelMapper.from(models);
    }

    @Override
    public List<Publication> findAllByUserId(UUID userId) {
        List<PublicationModel> models = client.findByUserId(userId.toString());
        if (models.isEmpty()) {
            return List.of();
        }
        return PublicationModelMapper.from(models);
    }

    @Override
    public List<Publication> findLatest(int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("creationDate").descending());
        List<PublicationModel> models = client.findAll(pageable).getContent();
        if (models.isEmpty()) {
            return List.of();
        }

        return PublicationModelMapper.from(models);
    }

    @Override
    public List<Publication> findByDescription(String description, int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("creationDate").descending());
        List<PublicationModel> models = client.findByDescriptionContainingIgnoreCase(description, pageable);
        if (models.isEmpty()) {
            return List.of();
        }

        return PublicationModelMapper.from(models);
    }

    @Override
    public List<Publication> findByTag(String tagname, int page, int limit) {
        Pageable pageable = PageRequest.of(page, limit, Sort.by("creationDate").descending());
        List<PublicationModel> models = client.findByTagsNameIgnoreCase(tagname, pageable);
        if (models.isEmpty()) {
            return List.of();
        }

        return PublicationModelMapper.from(models);
    }

    @Override
    public void deleteAll() {
        client.deleteAll();
    }

    @Override
    public void addComment(Comment comment, UUID publicationId) {
        CommentModel commentModel = CommentModelMapper.from(comment);
        PublicationModel publicationModel = client.findById(publicationId.toString())
            .orElseThrow(() -> new PublicationNotFoundException(publicationId));

        commentModel.setPublication(publicationModel);
        publicationModel.getComments().add(commentModel);

        client.save(publicationModel);
    }

    @Override
    public void addReaction(Reaction reaction, UUID publicationId) {
        ReactionModel reactionModel = ReactionModelMapper.from(reaction);
        PublicationModel publicationModel = client.findById(publicationId.toString())
            .orElseThrow(() -> new PublicationNotFoundException(publicationId));
        reactionModel.setPublication(publicationModel);
        publicationModel.getReactions().add(reactionModel);

        client.save(publicationModel);
    }
}
