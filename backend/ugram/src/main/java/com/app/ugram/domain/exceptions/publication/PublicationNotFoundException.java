package com.app.ugram.domain.exceptions.publication;

import com.app.ugram.domain.exceptions.CustomException;

import java.util.UUID;

public class PublicationNotFoundException extends CustomException {
    public static final String EXCEPTION_TYPE = "PUBLICATION_NOT_FOUND";
    public static final String MESSAGE = "publication %s not found";

    public PublicationNotFoundException(UUID publicationId) {
        super(EXCEPTION_TYPE, String.format(MESSAGE, publicationId.toString()));
    }
}

