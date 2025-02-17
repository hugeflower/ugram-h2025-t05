package com.app.ugram.api.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class InternalExceptionMapper {
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Object> handleInternalExceptions(Exception exception) {
        ErrorResponseBody body = new ErrorResponseBody(exception.getMessage());
        return new ResponseEntity<>(body, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
