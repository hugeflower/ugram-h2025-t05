package com.app.ugram.infrastructure.publication.exceptions;

public class PublicationNotFoundException extends RuntimeException {
    public PublicationNotFoundException(String message) {
        super(message);
    }
}
