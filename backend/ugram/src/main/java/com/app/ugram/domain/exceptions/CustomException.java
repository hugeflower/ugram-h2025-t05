package com.app.ugram.domain.exceptions;

public class CustomException extends RuntimeException {
    private final String exceptionType;

    public CustomException(String exceptionType, String description) {
        super(description);
        this.exceptionType = exceptionType;
    }

    public String getExceptionType() {
        return exceptionType;
    }
}
