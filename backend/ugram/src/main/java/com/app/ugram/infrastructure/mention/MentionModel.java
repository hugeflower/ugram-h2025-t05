package com.app.ugram.infrastructure.mention;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "mention")
public class MentionModel {
    @Id
    private String id;
    private String publicationId;
    private String userId;
    private String username;

    public MentionModel(String id, String publicationId, String userId, String username) {
        this.id = id;
        this.publicationId = publicationId;
        this.userId = userId;
        this.username = username;
    }

    public MentionModel() { }

    public String getId() {
        return id;
    }

    public String getPublicationId() {
        return publicationId;
    }

    public String getUserId() {
        return userId;
    }

    public String getUsername() {
        return username;
    }
}
