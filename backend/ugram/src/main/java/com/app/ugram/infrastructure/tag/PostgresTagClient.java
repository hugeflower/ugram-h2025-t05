package com.app.ugram.infrastructure.tag;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostgresTagClient extends JpaRepository<TagModel, String> {
    List<TagModel> findByPublicationId(String publicationId);
}
