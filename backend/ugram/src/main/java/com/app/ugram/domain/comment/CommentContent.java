package com.app.ugram.domain.comment;

public class CommentContent {
    private final String text;

    public CommentContent(String text) {
        if (text == null || text.isBlank()) {
            throw new IllegalArgumentException("Content cannot be null or empty");
        }
        if (text.length() > 100) {
            throw new IllegalArgumentException("Invalid text content (max length 100)");
        }
        this.text = text;
    }
    public String toString() {
        return text;
    }
}

