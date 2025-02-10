package com.app.ugram.domain.mention;

import java.util.List;
import java.util.UUID;

public interface MentionRepository {
    void createMany(List<Mention> mentions);

    List<Mention> findByPublicationId(UUID id);
}
