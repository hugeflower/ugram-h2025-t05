package com.app.ugram.infrastructure.comment;

import com.app.ugram.infrastructure.publication.PublicationModel;
import jakarta.persistence.*;

@Entity
@Table(name = "comment")
public class CommentModel {
    @Id
    private String id;
    private String ownerId;
    private String content;
    private String creationDateTime;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publication_id")
    private PublicationModel publication;

    public CommentModel(String id, String ownerId, String content, String creationDateTime) {
        this.id = id;
        this.ownerId = ownerId;
        this.content = content;
        this.creationDateTime = creationDateTime;
    }

    public CommentModel() {
    }

    public String getId() {
        return id;
    }

    public String getOwnerId() {
        return ownerId;
    }

    public String getContent() {
        return content;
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
