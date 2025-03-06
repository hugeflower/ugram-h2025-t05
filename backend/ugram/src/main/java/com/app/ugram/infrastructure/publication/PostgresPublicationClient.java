package com.app.ugram.infrastructure.publication;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Pageable;

import java.util.List;

@Repository
public interface PostgresPublicationClient extends JpaRepository<PublicationModel, String> {
    List<PublicationModel> findByUserId(String userId, Pageable pageable);

    List<PublicationModel> findByDescriptionContaining(String description, Pageable pageable);

    List<PublicationModel> findByTags_Name(String tagname, Pageable pageable);

    List<PublicationModel> findByTags_name(String tagsName, Pageable pageable);
}
