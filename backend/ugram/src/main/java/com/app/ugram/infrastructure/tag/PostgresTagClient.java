package com.app.ugram.infrastructure.tag;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PostgresTagClient extends JpaRepository<TagModel, String> {
}
