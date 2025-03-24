package com.app.ugram.infrastructure.reaction;

import com.app.ugram.infrastructure.publication.PublicationModel;
import jakarta.persistence.*;

@Entity
@Table(name = "reaction")
public class ReactionModel {
    @Id
    private String id;
    private String ownerId;
    private String creationDateTime;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publication_id")
    private PublicationModel publication;

    public ReactionModel(String id, String ownerId, String creationDateTime) {
        this.id = id;
        this.ownerId = ownerId;
        this.creationDateTime = creationDateTime;
    }

    public ReactionModel() {

    }

    public String getId() {
        return id;
    }

    public String getOwnerId() {
        return ownerId;
    }

    public String getCreationDateTime() {
        return creationDateTime;
    }

    public PublicationModel getPublication() {
        return publication;
    }

    public void setPublication(PublicationModel publicationModel) {
        this.publication = publicationModel;
    }
}
