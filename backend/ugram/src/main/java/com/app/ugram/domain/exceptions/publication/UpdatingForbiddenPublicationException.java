package com.app.ugram.domain.exceptions.publication;

import com.app.ugram.domain.exceptions.CustomException;

public class UpdatingForbiddenPublicationException extends CustomException {
    public static final String EXCEPTION_TYPE = "UPDATING_FORBIDDEN_PUBLICATION";
    public static final String MESSAGE = "The current user tried to update a publication that was not made by him";

    public UpdatingForbiddenPublicationException() {
        super(EXCEPTION_TYPE, MESSAGE);
    }
}
