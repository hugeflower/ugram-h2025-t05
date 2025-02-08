package com.app.ugram.infrastructure.mention;

import com.app.ugram.infrastructure.publication.PublicationModel;
import jakarta.persistence.*;

@Entity
@Table(name = "mention")
public class MentionModel {
    @Id
    private String id;
    private String mentionedUserId;
    private String username;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publication_id")
    private PublicationModel publication;

    public MentionModel(String id, String mentionedUserId, String username) {
        this.id = id;
        this.mentionedUserId = mentionedUserId;
        this.username = username;
    }

    public MentionModel() {
    }

    public String getId() {
        return id;
    }

    public String getMentionedUserId() {
        return mentionedUserId;
    }

    public String getUsername() {
        return username;
    }

    public PublicationModel getPublication() {
        return publication;
    }

    public void setPublication(PublicationModel publication) {
        this.publication = publication;
    }
}
