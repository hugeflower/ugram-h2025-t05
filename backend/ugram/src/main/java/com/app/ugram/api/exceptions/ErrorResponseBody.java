package com.app.ugram.api.exceptions;

import com.fasterxml.jackson.annotation.JsonCreator;

public class ErrorResponseBody {

    public final String message;

    @JsonCreator
    public ErrorResponseBody(String message) {
        this.message = message;
    }
}
