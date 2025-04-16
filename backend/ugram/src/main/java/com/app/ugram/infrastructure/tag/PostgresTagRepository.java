package com.app.ugram.infrastructure.tag;

import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.tag.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public class PostgresTagRepository implements TagRepository {
    private final PostgresTagClient client;

    @Autowired
    public PostgresTagRepository(PostgresTagClient client) {
        this.client = client;
    }

    @Override
    public void createMany(List<Tag> tags) {
        List<TagModel> tagModels = tags.stream().map(TagModelMapper::from).toList();
        client.saveAll(tagModels);
    }

    @Override
    public List<Tag> findByPublicationId(UUID publicationId) {
        List<TagModel> tagModels = client.findByPublicationId(publicationId.toString());
        return tagModels.stream().map(TagModelMapper::from).toList();
    }

    @Override
    public List<Tag> findAllTags() {
        List<TagModel> tagModels = client.findAll();
        return tagModels.stream().map(TagModelMapper::from).toList();
    }

    @Override
    public List<Tag> findByname(String name, int i, int limit) {
        List<TagModel> tagModels = client.findByNameContainingIgnoreCase(name);
        return tagModels.stream().map(TagModelMapper::from).toList();
    }
}
