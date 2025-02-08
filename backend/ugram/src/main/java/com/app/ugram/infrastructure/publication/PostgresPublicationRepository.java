package com.app.ugram.infrastructure.publication;

import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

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
}
