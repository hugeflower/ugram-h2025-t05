package com.app.ugram.infrastructure.mention;

import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.mention.MentionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public class PostgresMentionRepository implements MentionRepository {
    private final PostgresMentionClient client;

    @Autowired
    public PostgresMentionRepository(PostgresMentionClient client) {
        this.client = client;
    }

    @Override
    public void createMany(List<Mention> mentions) {
        List<MentionModel> models = mentions.stream().map(MentionModelMapper::from).toList();
        client.saveAll(models);
    }

    @Override
    public List<Mention> findByPublicationId(UUID id) {
        List<MentionModel> models = client.findByPublicationId(id.toString());
        return models.stream().map(MentionModelMapper::from).toList();
    }
}
