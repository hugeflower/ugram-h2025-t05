package com.app.ugram.domain.exceptions.picture;

import com.app.ugram.domain.exceptions.CustomException;

public class PictureNotFoundException extends CustomException {
    public static final String EXCEPTION_TYPE = "PICTURE_NOT_FOUND";
    public static final String MESSAGE = "picture not found";

    public PictureNotFoundException() {
        super(EXCEPTION_TYPE, MESSAGE);
    }
}
