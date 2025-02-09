package com.app.ugram.infrastructure.publication;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "publication")
public class PublicationModel {
    @Id
    private String id;
    private String userId;
    private String description;
    private String pictureUrl;
    private String creationDate;

    public PublicationModel(String id, String userId, String description, String pictureUrl, String creationDate) {
        this.id = id;
        this.userId = userId;
        this.description = description;
        this.pictureUrl = pictureUrl;
        this.creationDate = creationDate;
    }

    public PublicationModel() {
    }

    public String getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public String getDescription() {
        return description;
    }

    public String getPictureUrl() {
        return pictureUrl;
    }

    public String getCreationDate() {
        return creationDate;
    }
}
