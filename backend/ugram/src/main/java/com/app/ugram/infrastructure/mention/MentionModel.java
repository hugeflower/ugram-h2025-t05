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
    private String mentionedUserId;
    private String username;

    public MentionModel(String id, String publicationId, String mentionedUserId, String username) {
        this.id = id;
        this.publicationId = publicationId;
        this.mentionedUserId = mentionedUserId;
        this.username = username;
    }

    public MentionModel() {
    }

    public String getId() {
        return id;
    }

    public String getPublicationId() {
        return publicationId;
    }

    public String getMentionedUserId() {
        return mentionedUserId;
    }

    public String getUsername() {
        return username;
    }
}
