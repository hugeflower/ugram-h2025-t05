package com.app.ugram.infrastructure.publication;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Pageable;

import java.util.List;

@Repository
public interface PostgresPublicationClient extends JpaRepository<PublicationModel, String> {
    List<PublicationModel> findByUserId(String userId, Pageable pageable);

    List<PublicationModel> findByUserId(String userId);

    List<PublicationModel> findByDescriptionContainingIgnoreCase(String description, Pageable pageable);

    void deleteByUserId(String string);

    List<PublicationModel> findByTagsNameIgnoreCase(String tagname, Pageable pageable);

}
