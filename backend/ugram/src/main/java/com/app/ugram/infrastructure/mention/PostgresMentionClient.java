package com.app.ugram.infrastructure.mention;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PostgresMentionClient extends JpaRepository<MentionModel, String> {
}
