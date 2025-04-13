package com.app.ugram.api.exceptions;

import com.app.ugram.domain.exceptions.CustomException;
import com.app.ugram.domain.exceptions.picture.PictureNotFoundException;
import com.app.ugram.domain.exceptions.publication.PublicationNotFoundException;
import com.app.ugram.domain.exceptions.publication.UpdatingForbiddenPublicationException;
import com.app.ugram.domain.exceptions.user.UserNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class CustomExceptionMapper {
    @ExceptionHandler(CustomException.class)
    public ResponseEntity<Object> handleCustomExceptions(CustomException exception) {
        ErrorResponseBody body = new ErrorResponseBody(exception.getMessage());
        return new ResponseEntity<>(body, getStatusCode(exception.getExceptionType()));
    }

    private static HttpStatus getStatusCode(String exceptionType) {
        return switch (exceptionType) {
            case
                PublicationNotFoundException.EXCEPTION_TYPE,
                UserNotFoundException.EXCEPTION_TYPE,
                PictureNotFoundException.EXCEPTION_TYPE -> HttpStatus.NOT_FOUND;
            case UpdatingForbiddenPublicationException.EXCEPTION_TYPE -> HttpStatus.FORBIDDEN;
            default -> throw new IllegalStateException("Unexpected value: " + exceptionType);
        };
    }
}
