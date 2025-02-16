package com.app.ugram.domain.publication;

public class Description {
    private final String text;

    public Description(String text) {
        if (text.length() > 100 || text.isEmpty()) {
            throw new IllegalArgumentException("Invalid description (max length 100)");
        }
        this.text = text;
    }

    public String toString() {
        return text;
    }
}
