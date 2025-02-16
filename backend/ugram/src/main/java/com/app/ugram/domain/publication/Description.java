package com.app.ugram.domain.publication;

public class Description {
    private final String text;

    public Description(String text) {
        if (text.length() > 500 || text.length() < 2) {
            throw new IllegalArgumentException("Invalid description format : min length 2, max length 500");
        }
        this.text = text;
    }

    public String toString() {
        return text;
    }
}
