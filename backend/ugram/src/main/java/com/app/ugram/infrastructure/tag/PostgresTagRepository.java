package com.app.ugram.infrastructure.tag;

import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.tag.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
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
}
