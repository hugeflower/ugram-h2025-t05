package com.app.ugram.domain.user;

public class Name {
    private final String name;

    public Name(String name) {
        if (name.length() > 50 || name.isEmpty()) {
            throw new IllegalArgumentException("Invalid name format (max length 50)");
        }
        this.name = name;
    }

    public String toString() {
        return name;
    }

    public int length() {
        return name.length();
    }
}
