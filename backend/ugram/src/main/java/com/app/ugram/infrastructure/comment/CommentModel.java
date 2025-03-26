package com.app.ugram.infrastructure.comment;

import com.app.ugram.infrastructure.publication.PublicationModel;
import jakarta.persistence.*;

@Entity
@Table(name = "comment")
public class CommentModel {
    @Id
    private String id;
    private String userName;
    private String content;
    private String creationDateTime;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publication_id")
    private PublicationModel publication;

    public CommentModel(String id, String userName, String content, String creationDateTime) {
        this.id = id;
        this.userName = userName;
        this.content = content;
        this.creationDateTime = creationDateTime;
    }

    public CommentModel() {
    }

    public String getId() {
        return id;
    }

    public String getUserName() {
        return userName;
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
