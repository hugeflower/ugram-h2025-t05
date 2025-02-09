package com.app.ugram.infrastructure.publication;

import com.app.ugram.domain.publication.Publication;

public class PublicationModelMapper {
    public static PublicationModel from(Publication publication) {
        return new PublicationModel(
            publication.getId().toString(),
            publication.getUserId().toString(),
            publication.getPictureUrl().toString(),
            publication.getDescription().toString(),
            publication.getCreationDate().toString()
        );
    }
}
