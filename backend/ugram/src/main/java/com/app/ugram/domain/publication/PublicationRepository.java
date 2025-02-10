package com.app.ugram.domain.publication;

import java.util.UUID;

public interface PublicationRepository {
    void create(Publication publication);

    Publication findById(UUID id);

    void update(Publication publication);

    void deleteById(UUID id);
}
