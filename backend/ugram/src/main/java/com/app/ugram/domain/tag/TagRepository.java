package com.app.ugram.domain.tag;

import java.util.List;
import java.util.UUID;

public interface TagRepository {
    void createMany(List<Tag> tags);

    List<Tag> findByPublicationId(UUID id);

    List<Tag> findAllTags();

    List<Tag> findByname(String description, int i, int limit);
}
