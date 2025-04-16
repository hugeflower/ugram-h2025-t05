package com.app.ugram.infrastructure.tag;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostgresTagClient extends JpaRepository<TagModel, String> {
    List<TagModel> findByPublicationId(String publicationId);

    List<TagModel> findByNameContainingIgnoreCase(String name);
}
