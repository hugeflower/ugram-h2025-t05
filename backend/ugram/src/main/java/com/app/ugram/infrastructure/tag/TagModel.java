package com.app.ugram.infrastructure.tag;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tag")
public class TagModel {
    @Id
    private String id;
    private String publicationId;
    private String name;

    public TagModel(String id, String publicationId, String name) {
        this.id = id;
        this.publicationId = publicationId;
        this.name = name;
    }

    public TagModel() {
    }

    public String getId() {
        return id;
    }

    public String getPublicationId() {
        return publicationId;
    }

    public String getName() {
        return name;
    }
}
