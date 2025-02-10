package com.app.ugram.infrastructure.tag;

import com.app.ugram.infrastructure.publication.PublicationModel;
import jakarta.persistence.*;

@Entity
@Table(name = "tag")
public class TagModel {
    @Id
    private String id;
    private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publication_id")
    private PublicationModel publication;

    public TagModel(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public TagModel() {
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public PublicationModel getPublication() {
        return publication;
    }

    public void setPublication(PublicationModel publication) {
        this.publication = publication;
    }
}
