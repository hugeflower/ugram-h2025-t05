package com.app.ugram.domain.publication;

import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.reaction.Reaction;

import java.util.List;
import java.util.UUID;

public interface PublicationRepository {
    void create(Publication publication);

    Publication findById(UUID id);

    void update(Publication publication);

    void deleteById(UUID id);

    void deleteByUserId(UUID userId);

    List<Publication> findByUserId(UUID id, int page, int limit);

    List<Publication> findAllByUserId(UUID userId);

    List<Publication> findLatest(int page, int limit);

    List<Publication> findByDescription(String description, int page, int limit);

    List<Publication> findByTag(String description, int page, int limit);

    void deleteAll(); // for admin purpose

    void addComment(Comment comment, UUID publicationId);

    void addReaction(Reaction reaction, UUID publicationId);
}
