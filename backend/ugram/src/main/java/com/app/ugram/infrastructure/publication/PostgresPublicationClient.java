package com.app.ugram.infrastructure.publication;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PostgresPublicationClient extends JpaRepository<PublicationModel, String> {
}
