package com.app.ugram.infrastructure.mention;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostgresMentionClient extends JpaRepository<MentionModel, String> {
    List<MentionModel> findByPublicationId(String publicationId);
}
