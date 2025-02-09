package com.app.ugram.infrastructure.publication;

import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.infrastructure.mention.PostgresMentionClient;
import com.app.ugram.infrastructure.publication.exceptions.PublicationNotFoundException;
import com.app.ugram.infrastructure.tag.PostgresTagClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class PostgresPublicationRepository implements PublicationRepository {
    private final PostgresPublicationClient client;
    private final PostgresTagClient tagClient;
    private final PostgresMentionClient mentionClient;

    @Autowired
    public PostgresPublicationRepository(PostgresPublicationClient postgresPublicationClient, PostgresTagClient tagClient,
                                         PostgresMentionClient mentionClient) {
        this.client = postgresPublicationClient;
        this.tagClient = tagClient;
        this.mentionClient = mentionClient;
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
            throw new PublicationNotFoundException("Publication not found for id: " + id);
        }

        return PublicationModelMapper.from(model);
    }

    @Override
    public void update(Publication publication) {
        PublicationModel model = PublicationModelMapper.from(publication);
        client.save(model);
    }
}
